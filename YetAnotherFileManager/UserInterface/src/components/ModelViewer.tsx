import {useCallback, useEffect, useRef, useState} from "react";
import styled, {keyframes} from "styled-components";
import {useTranslation} from "@t2penbix99wcoxkv3a4g/photino-net-utils";
import {fetchModelInfo, type ModelInfo} from "../api/models";
import {extensionOf} from "../utils/format";
import {LocalModelStage} from "./model/LocalStage";
import {modelLoadPercent, type ModelLoadProgress} from "./model/protocol";
import {WorkerModelStage} from "./model/WorkerStage";
import {ModelIcon} from "./Icons";

export interface ModelViewerProps {
    path: string;
    /** High-resolution static thumbnail shown while the model loads or when WebGL fails. */
    poster: string | null;
    /** File modification time; a change reloads the model and its probe info. */
    version?: number;
    className?: string;
}

type StageMode = "worker" | "local";

function workerModelSupported(): boolean {
    return typeof Worker !== "undefined"
        && typeof OffscreenCanvas !== "undefined"
        && typeof HTMLCanvasElement !== "undefined"
        && "transferControlToOffscreen" in HTMLCanvasElement.prototype;
}

function compactCount(value: number): string {
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value >= 10_000_000 ? 0 : 1)}M`;
    if (value >= 1_000) return `${(value / 1_000).toFixed(value >= 10_000 ? 0 : 1)}k`;
    return String(Math.round(value));
}

function compactDimension(value: number): string {
    const rounded = value >= 100 ? value.toFixed(0) : value >= 1 ? value.toFixed(3) : value.toPrecision(2);
    return rounded.replace(/\.?0+(?=$|e)/, "");
}

/** The short metadata tokens drawn over the viewer, most useful first. */
function infoFacts(info: ModelInfo): string[] {
    const facts: string[] = [];
    if (info.format) facts.push(info.format.toUpperCase());
    if (info.triangles > 0) facts.push(`${compactCount(info.triangles)} tris`);
    else if (info.vertices > 0) facts.push(`${compactCount(info.vertices)} verts`);
    if (info.meshes === 1) facts.push("1 mesh");
    else if (info.meshes > 1) facts.push(`${info.meshes} meshes`);
    if (info.materials > 0) facts.push(`${info.materials} mat${info.materials === 1 ? "" : "s"}`);
    if (info.width > 0 || info.height > 0 || info.depth > 0) {
        facts.push(`${compactDimension(info.width)} × ${compactDimension(info.height)} × ${compactDimension(info.depth)}`);
    }
    return facts;
}

/**
 * Interactive Three.js preview of a model file. A `.blend` is fetched converted to binary glTF.
 * The work runs in a worker with an OffscreenCanvas whenever the engine offers them, so parsing a
 * large FBX does not freeze the window; engines without them keep the main-thread renderer. The
 * poster stays visible underneath while the loading bar reports download and parse progress, and
 * remains the fallback when loading or WebGL fails.
 */
export function ModelViewer({path, poster, version = 0, className}: ModelViewerProps) {
    const t = useTranslation();
    const isBlend = extensionOf(path) === ".blend";
    const hostRef = useRef<HTMLDivElement | null>(null);
    const resetRef = useRef<(() => void) | null>(null);
    const [mode, setMode] = useState<StageMode>(() => workerModelSupported() ? "worker" : "local");
    const [ready, setReady] = useState(false);
    const [failed, setFailed] = useState(false);
    const [progress, setProgress] = useState<ModelLoadProgress>({stage: "download", loaded: 0, total: 0});
    const [info, setInfo] = useState<ModelInfo | null>(null);

    useEffect(() => {
        let alive = true;
        setInfo(null);

        void fetchModelInfo(path).then((value) => {
            if (alive) setInfo(value);
        });

        return () => {
            alive = false;
        };
    }, [path, version]);

    useEffect(() => {
        setReady(false);
        setFailed(false);
        setProgress({stage: "download", loaded: 0, total: 0});
        resetRef.current = null;
    }, [path, version, isBlend, mode]);

    const onProgress = useCallback((value: ModelLoadProgress) => setProgress(value), []);
    const onReady = useCallback(() => setReady(true), []);
    const onFailed = useCallback(() => {
        setReady(false);
        setFailed(true);
    }, []);
    const onUnsupported = useCallback(() => setMode("local"), []);

    const facts = (ready || isBlend) && info ? infoFacts(info) : [];
    const percent = modelLoadPercent(progress);
    const loading = !ready && !failed;

    return (
        <Root className={className} onDoubleClick={() => resetRef.current?.()} ref={hostRef}>
            {mode === "worker"
                ? (
                    <WorkerModelStage
                        hostRef={hostRef}
                        resetRef={resetRef}
                        path={path}
                        version={version}
                        isBlend={isBlend}
                        onProgress={onProgress}
                        onReady={onReady}
                        onFailed={onFailed}
                        onUnsupported={onUnsupported}
                    />
                )
                : (
                    <LocalModelStage
                        hostRef={hostRef}
                        resetRef={resetRef}
                        path={path}
                        version={version}
                        isBlend={isBlend}
                        onProgress={onProgress}
                        onReady={onReady}
                        onFailed={onFailed}
                    />
                )}
            {!ready && (
                poster
                    ? <Poster alt="" decoding="async" draggable={false} src={poster}/>
                    : (
                        <Placeholder $failed={failed}>
                            <ModelIcon size={56}/>
                        </Placeholder>
                    )
            )}
            {loading && (
                <LoadingOverlay
                    aria-label={t("loading")}
                    aria-valuemax={100}
                    aria-valuemin={0}
                    aria-valuenow={percent ?? undefined}
                    role="progressbar"
                >
                    <LoadingHead>
                        <span>{t("loading")}</span>
                        {percent !== null && <LoadingPercent>{percent}%</LoadingPercent>}
                    </LoadingHead>
                    <LoadingTrack>
                        {percent !== null
                            ? <LoadingFill $percent={percent}/>
                            : <LoadingIndeterminate/>}
                    </LoadingTrack>
                </LoadingOverlay>
            )}
            {facts.length > 0 && (
                <Meta $raised={!ready}>
                    {facts.map((fact) => <span key={fact}>{fact}</span>)}
                </Meta>
            )}
        </Root>
    );
}

const loadingSlide = keyframes`
    from {
        transform: translateX(-110%);
    }
    to {
        transform: translateX(310%);
    }
`;

const Root = styled.div`
    position: absolute;
    inset: 0;
    overflow: hidden;
    cursor: grab;
    touch-action: none;
    background:
        radial-gradient(circle at 50% 42%, rgba(var(--accent-rgb), 0.14), transparent 62%),
        linear-gradient(180deg, rgba(var(--bg-rgb), 0.12), rgba(var(--bg-rgb), 0.4));

    &:active {
        cursor: grabbing;
    }

    canvas {
        display: block;
        width: 100%;
        height: 100%;
        outline: none;
        touch-action: none;
    }
`;

const Poster = styled.img`
    position: absolute;
    inset: 0;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    padding: 6px;
    object-fit: contain;
    pointer-events: none;
    user-select: none;
    -webkit-user-drag: none;
`;

const Placeholder = styled.div<{ $failed: boolean }>`
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--text-muted);
    opacity: ${({$failed}) => $failed ? 0.55 : 0.45};
    pointer-events: none;
`;

const LoadingOverlay = styled.div`
    position: absolute;
    left: 10px;
    right: 10px;
    bottom: 10px;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 7px 10px 8px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: rgba(var(--bg-rgb), 0.78);
    color: var(--text-secondary);
    font-family: var(--font-details), var(--font-cjk);
    font-size: 10px;
    line-height: 1.3;
    pointer-events: none;
    user-select: none;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
`;

const LoadingHead = styled.div`
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
`;

const LoadingPercent = styled.span`
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-variant-numeric: tabular-nums;
`;

const LoadingTrack = styled.span`
    display: block;
    height: 4px;
    overflow: hidden;
    border-radius: 999px;
    background: rgba(var(--accent-rgb), 0.18);
`;

const LoadingFill = styled.span<{ $percent: number }>`
    display: block;
    width: ${({$percent}) => `${$percent}%`};
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    transition: width 120ms linear;
`;

const LoadingIndeterminate = styled.span`
    display: block;
    width: 34%;
    height: 100%;
    border-radius: 999px;
    background: var(--accent-gradient);
    animation: ${loadingSlide} 1.1s ease-in-out infinite;
    animation-play-state: var(--yafm-loop-play, running);
`;

const Meta = styled.div<{ $raised?: boolean }>`
    position: absolute;
    left: 8px;
    bottom: ${({$raised}) => $raised ? "58px" : "8px"};
    display: flex;
    flex-wrap: wrap;
    gap: 2px 8px;
    max-width: calc(100% - 16px);
    padding: 3px 7px;
    border: 1px solid var(--border-color);
    border-radius: 6px;
    background: rgba(var(--bg-rgb), 0.72);
    color: var(--text-secondary);
    font-family: var(--font-details), var(--font-cjk);
    font-size: 10px;
    line-height: 1.45;
    font-variant-numeric: tabular-nums;
    pointer-events: none;
    user-select: none;
    backdrop-filter: blur(8px);
`;
