import {isActive, subscribeActivity} from "../ui/activity";
import {useEffect, useLayoutEffect, useRef, useState} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {liveVideoBase} from "../api/files";
import {Range, rangeFill} from "../ui/inputs";
import {useVideoPreviewVolume} from "../ui/previewVolume";
import {
    CenterControl,
    FallbackNote,
    FallbackStage,
    formatTime,
    MediaControlRow,
    MediaControls,
    MediaTimes,
    MediaVolumeControl,
    VideoStage,
} from "../ui/mediaControls";
import {FileIcon, PlayIcon} from "./Icons";
import {
    clampSeekTarget,
    mediaDuration,
    parseNativeMediaPacket,
    type NativeMediaPacket
} from "../utils/mediaPlayback";
import {MediaFade} from "../utils/mediaFade";

interface NativeVideoStageProps {
    /** Physical path of the file; archive entries are already extracted by the preview pane. */
    path: string;
    poster: string | null;
    /** Play audio in video previews; off keeps the preview muted until the user uses the volume control. */
    videoAudio: boolean;
    /** Start playing as soon as the file is open; off waits for the play button. */
    videoAutoplay: boolean;
}

interface ReadyMessage {
    type?: string;
    duration?: number;
    width?: number;
    height?: number;
    hasAudio?: boolean;
    message?: string;
    epoch?: number;
}

interface PcmRequest {
    id: number;
    buffer: ArrayBuffer;
}

interface PcmResponse {
    id: number;
    left: Float32Array;
    right: Float32Array;
}

interface AudioChunk {
    buffer: ArrayBuffer;
    ptsMs: number;
}

/** 80 ms lead matches the host's pacing so a late chunk still joins the queue on time. */
const AUDIO_LEAD_SECONDS = 0.08;

/** Raw chunks waiting for the worker: enough to absorb jitter, small enough to bound memory. */
const MAX_QUEUED_AUDIO_CHUNKS = 24;

/**
 * The fallback video player for formats Chromium cannot decode: Windows Media Foundation decodes
 * the file in the host, and this stage paints the RGBA frames on a canvas while playing the PCM
 * chunks through WebAudio. It keeps the same control strip as the native <video> stage.
 */
export function NativeVideoStage({path, poster, videoAudio, videoAutoplay}: NativeVideoStageProps) {
    const t = useTranslation();
    const [status, setStatus] = useState<"connecting" | "ready" | "error">("connecting");
    const [playing, setPlaying] = useState(false);
    const [hover, setHover] = useState(false);
    const [duration, setDuration] = useState(0);
    const [position, setPosition] = useState(0);
    const [frameShown, setFrameShown] = useState(false);
    const {volume, changeVolume, toggleMute} = useVideoPreviewVolume(videoAudio, videoAutoplay, path);

    const stageRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const socketRef = useRef<WebSocket | null>(null);
    const imageDataRef = useRef<ImageData | null>(null);
    const frameShownRef = useRef(false);
    const failedRef = useRef(false);
    const endedRef = useRef(false);
    const epochRef = useRef(0);
    const durationRef = useRef(0);
    const autoplayRef = useRef(videoAutoplay);
    const volumeRef = useRef(volume);
    const statusRef = useRef(status);
    const playingRef = useRef(playing);
    const resumeOnActiveRef = useRef(false);
    const audioContextRef = useRef<AudioContext | null>(null);
    const gainNodeRef = useRef<GainNode | null>(null);
    const sourcesRef = useRef<AudioBufferSourceNode[]>([]);
    const lastScheduledEndRef = useRef(0);
    const workerRef = useRef<Worker | null>(null);
    const workerFailedRef = useRef(false);
    const audioQueueRef = useRef<AudioChunk[]>([]);
    const audioInFlightRef = useRef<{ id: number; ptsMs: number } | null>(null);
    const audioRequestIdRef = useRef(0);
    const acceptAudioRef = useRef(false);
    const pausingRef = useRef(false);
    const fadeRef = useRef<MediaFade | null>(null);
    const fade = fadeRef.current ?? (fadeRef.current = new MediaFade((level) => {
        const gain = gainNodeRef.current;
        if (gain)
            gain.gain.value = level;
    }, 0));

    autoplayRef.current = videoAutoplay;
    volumeRef.current = volume;
    statusRef.current = status;
    playingRef.current = playing;

    /** Stops and forgets every queued audio chunk; called on pause, seek and close. */
    const stopAudio = () => {
        // Dropping in-flight/queued chunks makes late worker replies stale (their id no longer
        // matches), so old audio never leaks into the next play or seek position.
        audioQueueRef.current = [];
        audioInFlightRef.current = null;

        const sources = sourcesRef.current;
        sourcesRef.current = [];

        for (const source of sources) {
            try {
                source.stop();
            } catch {
                // The source may already have ended.
            }

            try {
                source.disconnect();
            } catch {
                // Disconnecting twice is harmless.
            }
        }

        lastScheduledEndRef.current = 0;
    };

    /** Creates the AudioContext on the first unmuted chunk or user click; it may be suspended. */
    const ensureAudio = (): AudioContext | null => {
        let context = audioContextRef.current;

        if (!context) {
            try {
                context = new AudioContext();
            } catch {
                return null;
            }

            const gain = context.createGain();
            gain.gain.value = fade.currentLevel;
            gain.connect(context.destination);
            audioContextRef.current = context;
            gainNodeRef.current = gain;
        }

        if (context.state === "suspended")
            void context.resume().catch(() => undefined);

        return context;
    };

    /** Schedules converted stereo frames on WebAudio in the same way the old main-thread path did. */
    const schedulePcm = (left: Float32Array, right: Float32Array) => {
        if (!acceptAudioRef.current || volumeRef.current <= 0 || left.length === 0)
            return;

        const context = ensureAudio();
        const gain = gainNodeRef.current;
        if (!context || !gain || context.state !== "running")
            return;

        const buffer = context.createBuffer(2, left.length, 48000);
        buffer.getChannelData(0).set(left);
        buffer.getChannelData(1).set(right);

        const source = context.createBufferSource();
        source.buffer = buffer;
        source.connect(gain);

        const startAt = Math.max(context.currentTime + AUDIO_LEAD_SECONDS, lastScheduledEndRef.current);
        source.start(startAt);
        lastScheduledEndRef.current = startAt + buffer.duration;
        sourcesRef.current.push(source);
        source.onended = () => {
            sourcesRef.current = sourcesRef.current.filter((item) => item !== source);
        };
    };

    /** Synchronous conversion kept as the fallback when the worker cannot start or crashes. */
    const decodeAndSchedule = (pcm: ArrayBuffer) => {
        if (!acceptAudioRef.current || volumeRef.current <= 0)
            return;

        const frames = Math.floor(pcm.byteLength / 4);
        if (frames <= 0)
            return;

        const view = new DataView(pcm);
        const left = new Float32Array(frames);
        const right = new Float32Array(frames);

        for (let i = 0; i < frames; i++) {
            const at = i * 4;
            left[i] = view.getInt16(at, true) / 32768;
            right[i] = view.getInt16(at + 2, true) / 32768;
        }

        schedulePcm(left, right);
    };

    /** Tears down a broken worker and converts whatever is still queued on the main thread. */
    const failWorker = (pending?: AudioChunk) => {
        workerFailedRef.current = true;
        audioInFlightRef.current = null;
        const worker = workerRef.current;
        workerRef.current = null;

        if (worker) {
            worker.onmessage = null;
            worker.onerror = null;
            worker.terminate();
        }

        const queued = pending ? [pending, ...audioQueueRef.current] : audioQueueRef.current;
        audioQueueRef.current = [];
        for (const chunk of queued) decodeAndSchedule(chunk.buffer);
    };

    /** Sends the next queued chunk; one in flight at a time keeps replies in pts/request order. */
    const pumpAudio = () => {
        const worker = workerRef.current;
        if (!worker || audioInFlightRef.current)
            return;

        const chunk = audioQueueRef.current.shift();
        if (!chunk)
            return;

        const id = ++audioRequestIdRef.current;
        const request: PcmRequest = {id, buffer: chunk.buffer};
        try {
            worker.postMessage(request, [chunk.buffer]);
            audioInFlightRef.current = {id, ptsMs: chunk.ptsMs};
        } catch {
            // A failed postMessage means the worker is unusable; keep this chunk ahead of the queue.
            failWorker(chunk);
        }
    };

    const handleWorkerMessage = (message: PcmResponse) => {
        const inFlight = audioInFlightRef.current;
        // Ignore replies from before a pause/seek or from a worker that has since been replaced.
        if (!inFlight || inFlight.id !== message.id)
            return;

        audioInFlightRef.current = null;
        schedulePcm(message.left, message.right);
        pumpAudio();
    };

    const ensureWorker = (): Worker | null => {
        if (workerFailedRef.current)
            return null;
        if (workerRef.current)
            return workerRef.current;
        if (typeof Worker === "undefined") {
            workerFailedRef.current = true;
            return null;
        }

        let worker: Worker;
        try {
            worker = new Worker(new URL("./pcm.worker.ts", import.meta.url), {type: "module"});
        } catch {
            workerFailedRef.current = true;
            return null;
        }

        worker.onmessage = (event: MessageEvent<PcmResponse>) => handleWorkerMessage(event.data);
        worker.onerror = () => failWorker();
        workerRef.current = worker;
        return worker;
    };

    const enqueueAudio = (buffer: ArrayBuffer, ptsMs: number) => {
        if (!acceptAudioRef.current || volumeRef.current <= 0)
            return;

        if (!ensureWorker()) {
            decodeAndSchedule(buffer);
            return;
        }

        const queue = audioQueueRef.current;
        // A slow worker must not accumulate memory without bound; drop the oldest chunk so audio
        // stays near the video frame instead of drifting behind it.
        if (queue.length >= MAX_QUEUED_AUDIO_CHUNKS)
            queue.shift();

        queue.push({buffer, ptsMs});
        pumpAudio();
    };

    const sendCommand = (command: Record<string, unknown>) => {
        const socket = socketRef.current;
        if (!socket || socket.readyState !== WebSocket.OPEN)
            return;

        try {
            socket.send(JSON.stringify(command));
        } catch {
            // The receive loop notices a closed socket and the effect cleans up.
        }
    };

    /** Completes a requested pause once the gain ramp has reached silence. */
    const finishPause = () => {
        if (!pausingRef.current)
            return;

        pausingRef.current = false;
        acceptAudioRef.current = false;
        sendCommand({type: "pause"});
        stopAudio();
        fade.snap(volumeRef.current);
    };

    useLayoutEffect(() => {
        if (pausingRef.current)
            return;

        if (!playing) {
            fade.snap(volume);
            if (volume <= 0)
                stopAudio();
            return;
        }

        if (volume <= 0) {
            if (fade.currentLevel <= 0) {
                stopAudio();
                return;
            }
            fade.fadeTo(0, {
                onComplete: () => {
                    if (!pausingRef.current && volumeRef.current <= 0)
                        stopAudio();
                }
            });
            return;
        }

        // Unmuting an autoplaying preview happens on a user gesture, so this also resumes a
        // suspended AudioContext that the browser refused to start on its own.
        ensureAudio();
        fade.fadeTo(volume);
    }, [volume]);

    /** Pauses the decoder and audio when the window goes to the background; resumes if it was playing. */
    useEffect(() => subscribeActivity((nowActive) => {
        if (!nowActive) {
            if (pausingRef.current) {
                pausingRef.current = false;
                sendCommand({type: "pause"});
                stopAudio();
                fade.cancel();
                fade.snap(volumeRef.current);
                setPlaying(false);
                return;
            }

            if (!playingRef.current)
                return;

            resumeOnActiveRef.current = true;
            acceptAudioRef.current = false;
            fade.cancel();
            sendCommand({type: "pause"});
            stopAudio();
            fade.snap(volumeRef.current);
            setPlaying(false);
            return;
        }

        if (!resumeOnActiveRef.current)
            return;

        resumeOnActiveRef.current = false;

        if (statusRef.current !== "ready" || endedRef.current)
            return;

        pausingRef.current = false;
        fade.snap(0);
        acceptAudioRef.current = true;
        if (volumeRef.current > 0)
            ensureAudio();
        sendCommand({type: "play"});
        setPlaying(true);
        if (volumeRef.current > 0)
            fade.fadeTo(volumeRef.current);
    }), []);

    useEffect(() => () => {
        // One worker per mounted player: tear it down with the component, not on path changes.
        pausingRef.current = false;
        fade.cancel();
        const worker = workerRef.current;
        workerRef.current = null;
        audioQueueRef.current = [];
        audioInFlightRef.current = null;

        if (worker) {
            worker.onmessage = null;
            worker.onerror = null;
            worker.terminate();
        }
    }, []);

    useEffect(() => {
        let alive = true;

        setStatus("connecting");
        setPlaying(false);
        setHover(false);
        setDuration(0);
        setPosition(0);
        setFrameShown(false);
        frameShownRef.current = false;
        failedRef.current = false;
        endedRef.current = false;
        epochRef.current = 0;
        durationRef.current = 0;
        imageDataRef.current = null;
        pausingRef.current = false;
        acceptAudioRef.current = false;
        fade.cancel();
        fade.snap(0);
        stopAudio();

        const socketForCleanup = () => socketRef.current;
        const stage = stageRef.current;
        const rect = stage?.getBoundingClientRect();
        const requestWidth = Math.max(64, Math.min(640, Math.round(rect?.width || 320)));
        const requestHeight = Math.max(48, Math.min(640, Math.round(rect?.height || 210)));

        const fail = () => {
            if (!alive || failedRef.current)
                return;

            failedRef.current = true;
            pausingRef.current = false;
            acceptAudioRef.current = false;
            fade.cancel();
            setPlaying(false);
            setStatus("error");
            stopAudio();
            fade.snap(0);

            const socket = socketRef.current;
            socketRef.current = null;
            if (socket) {
                try {
                    socket.close();
                } catch {
                    // Already closed.
                }
            }
        };

        let frameHandle = 0;
        let pendingFrame: (NativeMediaPacket & {kind: "frame"; buffer: ArrayBuffer}) | null = null;
        let context: CanvasRenderingContext2D | null = null;

        const drawFrame = () => {
            frameHandle = 0;

            const pending = pendingFrame;
            pendingFrame = null;
            if (!alive || !pending || pending.epoch !== epochRef.current)
                return;

            const canvas = canvasRef.current;
            if (!canvas)
                return;

            const {width, height} = pending;
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
                imageDataRef.current = new ImageData(width, height);
            }

            const image = imageDataRef.current ?? (imageDataRef.current = new ImageData(width, height));
            image.data.set(new Uint8Array(pending.buffer, pending.offset, pending.byteLength));
            context ??= canvas.getContext("2d");
            context?.putImageData(image, 0, 0);

            if (!frameShownRef.current) {
                frameShownRef.current = true;
                setFrameShown(true);
            }

            if (!endedRef.current)
                setPosition(pending.ptsMs / 1000);
        };

        const handleBinary = (buffer: ArrayBuffer) => {
            const packet = parseNativeMediaPacket(buffer);
            // Packets from a seek generation the page already left are stale: drop them so an
            // older frame or audio chunk cannot overwrite the new position.
            if (!packet || packet.epoch !== epochRef.current)
                return;

            if (packet.kind === "frame") {
                // Keep only the latest frame and paint it on the next animation frame, so a burst
                // from the decoder does not copy and upload several full frames between paints.
                pendingFrame = {...packet, buffer};
                if (frameHandle === 0) frameHandle = requestAnimationFrame(drawFrame);
                return;
            }

            // Copy the PCM range out of the socket frame so it can be transferred to the worker.
            enqueueAudio(buffer.slice(packet.offset, packet.offset + packet.byteLength), packet.ptsMs);
        };

        const handleText = (text: string) => {
            let message: ReadyMessage;

            try {
                message = JSON.parse(text) as ReadyMessage;
            } catch {
                return;
            }

            switch (message.type) {
                case "ready": {
                    const width = typeof message.width === "number" ? message.width : 0;
                    const height = typeof message.height === "number" ? message.height : 0;
                    const canvas = canvasRef.current;

                    if (canvas && width > 0 && height > 0) {
                        canvas.width = width;
                        canvas.height = height;
                        imageDataRef.current = new ImageData(width, height);
                    }

                    const total = mediaDuration(message.duration ?? 0);
                    durationRef.current = total;
                    setDuration(total);
                    setStatus("ready");

                    if (autoplayRef.current && isActive()) {
                        endedRef.current = false;
                        pausingRef.current = false;
                        fade.snap(0);
                        acceptAudioRef.current = true;
                        if (volumeRef.current > 0)
                            ensureAudio();
                        sendCommand({type: "play"});
                        setPlaying(true);
                        if (volumeRef.current > 0)
                            fade.fadeTo(volumeRef.current);
                    }

                    break;
                }
                case "end":
                    // An end notice queued before a newer seek belongs to the old generation.
                    if (typeof message.epoch === "number" && message.epoch !== epochRef.current)
                        break;

                    endedRef.current = true;
                    pausingRef.current = false;
                    acceptAudioRef.current = false;
                    fade.cancel();
                    if (frameHandle !== 0) {
                        cancelAnimationFrame(frameHandle);
                        frameHandle = 0;
                    }
                    pendingFrame = null;
                    setPlaying(false);
                    setPosition(durationRef.current);
                    stopAudio();
                    fade.snap(volumeRef.current);
                    break;
                case "error":
                    fail();
                    break;
            }
        };

        const connect = async () => {
            const base = await liveVideoBase();
            if (!alive)
                return;

            if (!base) {
                fail();
                return;
            }

            let socket: WebSocket;
            try {
                socket = new WebSocket(
                    `${base}/video?path=${encodeURIComponent(path)}&width=${requestWidth}&height=${requestHeight}`);
            } catch {
                fail();
                return;
            }

            socket.binaryType = "arraybuffer";
            socketRef.current = socket;

            socket.onmessage = (event) => {
                if (!alive)
                    return;

                if (typeof event.data === "string")
                    handleText(event.data);
                else if (event.data instanceof ArrayBuffer)
                    handleBinary(event.data);
            };
            socket.onerror = () => fail();
            socket.onclose = () => fail();
        };

        void connect();

        return () => {
            alive = false;
            pausingRef.current = false;
            acceptAudioRef.current = false;
            fade.cancel();
            if (frameHandle !== 0) {
                cancelAnimationFrame(frameHandle);
                frameHandle = 0;
            }
            pendingFrame = null;
            const socket = socketForCleanup();
            socketRef.current = null;

            if (socket) {
                if (socket.readyState === WebSocket.OPEN) {
                    try {
                        socket.send(JSON.stringify({type: "close"}));
                    } catch {
                        // The socket is already going away.
                    }
                }

                try {
                    socket.close();
                } catch {
                    // Already closed.
                }
            }

            stopAudio();
            fade.snap(0);
            const context = audioContextRef.current;
            audioContextRef.current = null;
            gainNodeRef.current = null;
            if (context)
                void context.close().catch(() => undefined);
        };
    }, [path]);

    const togglePlay = () => {
        if (status !== "ready")
            return;

        if (pausingRef.current) {
            pausingRef.current = false;
            acceptAudioRef.current = true;
            setPlaying(true);
            if (volumeRef.current > 0)
                ensureAudio();
            fade.fadeTo(volumeRef.current);
            return;
        }

        if (playing && !endedRef.current) {
            setPlaying(false);
            pausingRef.current = true;
            if (fade.currentLevel > 0)
                fade.fadeTo(0, {onComplete: finishPause});
            else
                finishPause();
            return;
        }

        if (endedRef.current) {
            endedRef.current = false;
            const epoch = ++epochRef.current;
            setPosition(0);
            stopAudio();
            sendCommand({type: "seek", t: 0, epoch});
        }

        pausingRef.current = false;
        fade.snap(0);
        acceptAudioRef.current = true;
        if (volumeRef.current > 0)
            ensureAudio();
        sendCommand({type: "play"});
        setPlaying(true);
        if (volumeRef.current > 0)
            fade.fadeTo(volumeRef.current);
    };

    const seekTo = (seconds: number) => {
        if (status !== "ready")
            return;

        const target = clampSeekTarget(seconds, durationRef.current);
        const epoch = ++epochRef.current;
        endedRef.current = false;
        setPosition(target);
        stopAudio();
        acceptAudioRef.current = playing && !pausingRef.current;
        sendCommand({type: "seek", t: target, epoch});
    };

    if (status === "error")
        return (
            <FallbackStage>
                {poster ? <img alt="" src={poster}/> : <FileIcon size={64}/>}
                <FallbackNote>{t("cannot_play_this_format_here")}</FallbackNote>
            </FallbackStage>
        );

    return (
        <VideoStage
            onClick={togglePlay}
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => setHover(false)}
            ref={stageRef}
        >
            {!frameShown && (poster
                ? <FallbackStage><img alt="" src={poster}/></FallbackStage>
                : <FileIcon size={64}/>)}

            <canvas ref={canvasRef}/>

            {status === "ready" && (
                <>
                    <CenterControl
                        $play
                        $visible={!playing}
                        aria-label={t("play")}
                        onClick={(event) => {
                            event.stopPropagation();
                            togglePlay();
                        }}
                        title={t("play")}
                        type="button"
                    >
                        <PlayIcon size={28}/>
                    </CenterControl>

                    <MediaControls $visible={hover} onClick={(event) => event.stopPropagation()}>
                        <MediaTimes>
                            <span>{formatTime(position)}</span>
                            <span>{formatTime(duration)}</span>
                        </MediaTimes>
                        <MediaControlRow>
                            <Range
                                $fill={rangeFill(position, 0, duration || 0)}
                                aria-label={t("seek")}
                                max={duration || 0}
                                min={0}
                                onChange={(event) => seekTo(Number(event.target.value))}
                                step={0.1}
                                type="range"
                                value={Math.min(position, duration || 0)}
                            />
                            <MediaVolumeControl
                                muteLabel={t("mute")}
                                onToggleMute={toggleMute}
                                onVolumeChange={changeVolume}
                                unmuteLabel={t("unmute")}
                                volume={volume}
                                volumeLabel={t("volume")}
                            />
                        </MediaControlRow>
                    </MediaControls>
                </>
            )}
        </VideoStage>
    );
}
