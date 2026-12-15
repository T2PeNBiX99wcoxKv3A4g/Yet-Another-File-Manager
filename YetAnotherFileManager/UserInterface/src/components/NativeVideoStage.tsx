import {useEffect, useRef, useState} from "react";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {liveVideoBase} from "../api/files";
import {Range, rangeFill} from "../ui/inputs";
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

interface NativeVideoStageProps {
    /** Physical path of the file; archive entries are already extracted by the preview pane. */
    path: string;
    poster: string | null;
    /** Sound setting; off starts muted and the speaker button toggles it. */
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
    const [audioOn, setAudioOn] = useState(videoAudio);
    const [volume, setVolume] = useState(1);
    const [frameShown, setFrameShown] = useState(false);

    const stageRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const socketRef = useRef<WebSocket | null>(null);
    const imageDataRef = useRef<ImageData | null>(null);
    const frameShownRef = useRef(false);
    const failedRef = useRef(false);
    const endedRef = useRef(false);
    const durationRef = useRef(0);
    const autoplayRef = useRef(videoAutoplay);
    const audioOnRef = useRef(videoAudio);
    const volumeRef = useRef(1);
    const audioContextRef = useRef<AudioContext | null>(null);
    const gainNodeRef = useRef<GainNode | null>(null);
    const sourcesRef = useRef<AudioBufferSourceNode[]>([]);
    const lastScheduledEndRef = useRef(0);
    const workerRef = useRef<Worker | null>(null);
    const workerFailedRef = useRef(false);
    const audioQueueRef = useRef<AudioChunk[]>([]);
    const audioInFlightRef = useRef<{ id: number; ptsMs: number } | null>(null);
    const audioRequestIdRef = useRef(0);

    autoplayRef.current = videoAutoplay;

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
            gain.gain.value = audioOnRef.current ? volumeRef.current : 0;
            gain.connect(context.destination);
            audioContextRef.current = context;
            gainNodeRef.current = gain;
        }

        if (context.state === "suspended")
            void context.resume().catch(() => undefined);

        return context;
    };

    /** Writes the current mute and volume state into the WebAudio gain node. */
    const applyGain = () => {
        const gain = gainNodeRef.current;
        if (gain)
            gain.gain.value = audioOnRef.current ? volumeRef.current : 0;
    };

    /** Schedules converted stereo frames on WebAudio in the same way the old main-thread path did. */
    const schedulePcm = (left: Float32Array, right: Float32Array) => {
        if (!audioOnRef.current || left.length === 0)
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
        if (!audioOnRef.current)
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
        if (!audioOnRef.current)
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

    useEffect(() => {
        // A new file starts at full slider volume; toggling the setting mid-file keeps the slider.
        volumeRef.current = 1;
        setVolume(1);
    }, [path]);

    useEffect(() => {
        audioOnRef.current = videoAudio;
        setAudioOn(videoAudio);
        applyGain();
        if (!videoAudio) stopAudio();
    }, [path, videoAudio]);

    useEffect(() => () => {
        // One worker per mounted player: tear it down with the component, not on path changes.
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
        durationRef.current = 0;
        imageDataRef.current = null;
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
            setPlaying(false);
            setStatus("error");
            stopAudio();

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
        let pendingFrame: { buffer: ArrayBuffer; ptsMs: number } | null = null;
        let context: CanvasRenderingContext2D | null = null;

        const drawFrame = () => {
            frameHandle = 0;

            const pending = pendingFrame;
            pendingFrame = null;
            if (!alive || !pending)
                return;

            const frameView = new DataView(pending.buffer);
            const width = frameView.getInt32(9, true);
            const height = frameView.getInt32(13, true);
            const bytes = width * height * 4;

            if (width <= 0 || height <= 0 || pending.buffer.byteLength < 17 + bytes)
                return;

            const canvas = canvasRef.current;
            if (!canvas)
                return;

            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
                imageDataRef.current = new ImageData(width, height);
            }

            const image = imageDataRef.current ?? (imageDataRef.current = new ImageData(width, height));
            image.data.set(new Uint8Array(pending.buffer, 17, bytes));
            context ??= canvas.getContext("2d");
            context?.putImageData(image, 0, 0);

            if (!frameShownRef.current) {
                frameShownRef.current = true;
                setFrameShown(true);
            }

            setPosition(pending.ptsMs / 1000);
        };

        const handleBinary = (buffer: ArrayBuffer) => {
            if (buffer.byteLength < 3)
                return;

            const view = new DataView(buffer);
            const kind = view.getUint8(0);

            if (kind === 1) {
                if (buffer.byteLength < 17)
                    return;

                // Keep only the latest frame and paint it on the next animation frame, so a burst
                // from the decoder does not copy and upload several full frames between paints.
                pendingFrame = {buffer, ptsMs: Number(view.getBigInt64(1, true))};
                if (frameHandle === 0) frameHandle = requestAnimationFrame(drawFrame);
                return;
            }

            if (kind === 2) {
                if (buffer.byteLength < 13)
                    return;

                const byteCount = view.getInt32(9, true);
                if (byteCount <= 0 || buffer.byteLength < 13 + byteCount)
                    return;

                // Copy the PCM range out of the socket frame so it can be transferred to the worker.
                enqueueAudio(buffer.slice(13, 13 + byteCount), Number(view.getBigInt64(1, true)));
            }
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

                    const total = typeof message.duration === "number" && Number.isFinite(message.duration)
                        ? message.duration
                        : 0;
                    durationRef.current = total;
                    setDuration(total);
                    setStatus("ready");

                    if (autoplayRef.current) {
                        endedRef.current = false;
                        ensureAudio();
                        sendCommand({type: "play"});
                        setPlaying(true);
                    }

                    break;
                }
                case "end":
                    endedRef.current = true;
                    setPlaying(false);
                    setPosition(durationRef.current);
                    stopAudio();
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

        if (playing) {
            setPlaying(false);
            sendCommand({type: "pause"});
            stopAudio();
            return;
        }

        if (endedRef.current) {
            endedRef.current = false;
            setPosition(0);
            sendCommand({type: "seek", t: 0});
        }

        ensureAudio();
        sendCommand({type: "play"});
        setPlaying(true);
    };

    const toggleAudio = () => {
        const next = !audioOn;

        if (next && volumeRef.current <= 0) {
            volumeRef.current = 1;
            setVolume(1);
        }

        audioOnRef.current = next;
        setAudioOn(next);
        applyGain();
        if (next)
            ensureAudio();
        else
            stopAudio();
    };

    const changeVolume = (next: number) => {
        const clamped = Math.min(1, Math.max(0, next));
        const on = clamped > 0;

        volumeRef.current = clamped;
        setVolume(clamped);
        audioOnRef.current = on;
        setAudioOn(on);
        applyGain();
        // Chunks are dropped while muted, so unmuting from the slider only brings back the next
        // one that arrives; the gain applies at once to any sources already scheduled.
        if (on)
            ensureAudio();
        else
            stopAudio();
    };

    const seekTo = (seconds: number) => {
        if (status !== "ready")
            return;

        const target = Math.max(0, Math.min(seconds, duration || seconds));
        endedRef.current = false;
        setPosition(target);
        stopAudio();
        sendCommand({type: "seek", t: target});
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
                                audioOn={audioOn}
                                muteLabel={t("mute")}
                                onToggleMute={toggleAudio}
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
