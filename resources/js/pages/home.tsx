import { Link } from '@inertiajs/react';
import { useState } from 'react';

import { PerchedBird, SlateBird } from '@/components/illustrations';

import audioShot from '../../images/screen-recorder/audio.jpg';
import editorShot from '../../images/screen-recorder/editor.jpg';
import bubbleFrame from '../../images/screen-recorder/frame-bubble.jpg';
import cameraFrame from '../../images/screen-recorder/frame-camera.jpg';
import cardFrame from '../../images/screen-recorder/frame-card.jpg';
import shortFrame from '../../images/screen-recorder/frame-short.jpg';
import layoutShot from '../../images/screen-recorder/layout.jpg';
import transcriptShot from '../../images/screen-recorder/transcript.jpg';

const SOURCE_URL = 'https://github.com/cuecan/screen-recorder';
const DOWNLOAD_URL = 'https://github.com/cuecan/screen-recorder/releases/latest/download/CueCan.dmg';
const PURCHASE_URL = 'https://buy.polar.sh/polar_cl_Cwh1JHCZ6BmnCSZamy8vKPnKL53Mb67JA9aSk3GqfnL';
const ISSUES_URL = 'https://github.com/cuecan/screen-recorder/issues/new/choose';
const DISCUSSIONS_URL = 'https://github.com/cuecan/screen-recorder/discussions';
const CONNECT_COMMAND = 'claude mcp add cuecan-mac -- /Applications/CueCan.app/Contents/Helpers/cuecan mcp';

type AspectMode = 'landscape' | 'vertical' | 'dual';
type FramingPreset = 'tall-card' | 'corner-card' | 'camera';
type InspectorTab = 'layouts' | 'framing' | 'sound';

const FRAMING_PRESETS: Record<
    FramingPreset,
    {
        label: string;
        src: string;
        alt: string;
        caption: string;
    }
> = {
    'tall-card': {
        label: 'Tall card',
        src: cardFrame,
        alt: 'A 16:9 frame rendered by CueCan showing the screen with a tall rounded camera card on the right edge',
        caption: 'Screen with a tall camera card on the right',
    },
    'corner-card': {
        label: 'Corner card',
        src: bubbleFrame,
        alt: 'A 16:9 frame rendered by CueCan showing the full screen with a compact rounded camera card in the bottom corner',
        caption: 'Full screen with a small camera card in the corner',
    },
    camera: {
        label: 'Camera only',
        src: cameraFrame,
        alt: 'A 16:9 frame rendered by CueCan showing the presenter camera alone',
        caption: 'Just your camera, full frame',
    },
};

const SCALE_STOPS = [
    {
        value: 0,
        label: '1×',
        dimensions: '1920 × 1080',
        frameWidthPct: 92,
        outputSizeClass: 'text-[0.875rem]',
        note: 'Captures a full 1920 × 1080 area at native scale.',
    },
    {
        value: 1,
        label: '1.5×',
        dimensions: '1280 × 720',
        frameWidthPct: 78,
        outputSizeClass: 'text-[1.0625rem]',
        note: 'Snaps the window smaller so text is easy to read on a laptop.',
    },
    {
        value: 2,
        label: '2×',
        dimensions: '960 × 540',
        frameWidthPct: 64,
        outputSizeClass: 'text-[1.0625rem] font-semibold',
        note: 'Code and terminals stay readable without zooming in post.',
    },
    {
        value: 3,
        label: '3×',
        dimensions: '640 × 360',
        frameWidthPct: 52,
        outputSizeClass: 'text-[1.0625rem] font-bold tracking-[-0.01em]',
        note: 'Small UI stays readable, even on a phone.',
    },
] as const;

const INSPECTOR_TABS: {
    id: InspectorTab;
    title: string;
    summary: string;
    detail: string;
}[] = [
    {
        id: 'layouts',
        title: 'Layouts',
        summary: 'Switch any clip between Side by side, Card, Camera, or Screen.',
        detail: 'Change card position, size, shape, and captions per clip without re-recording.',
    },
    {
        id: 'framing',
        title: 'Framing',
        summary: 'Move the camera card, zoom in, or hold on a single screen frame.',
        detail: 'Cut from your screen to a close-up of you in one click.',
    },
    {
        id: 'sound',
        title: 'Sound',
        summary: 'Reduce room noise, clean up your voice, and match YouTube loudness.',
        detail: "Mic and Mac audio stay on separate tracks so one doesn't drown out the other.",
    },
];

const MAC_NATIVE_FACTS = [
    {
        title: 'Native Swift app',
        body: 'Built for Apple silicon on macOS 26+. Runs offline with no account.',
    },
    {
        title: 'Plain files on disk',
        body: 'Recordings and projects live in ~/Movies/CueCan as .mov, .wav, and .json files.',
    },
    {
        title: 'Source on GitHub',
        body: 'Signed and notarized binaries, with the source public if you want to read or compile it yourself.',
    },
];

const FREE_TIER_ITEMS = [
    'Signed Mac beta builds (30-day rolling updates)',
    'Full source code on GitHub',
    'Free to compile from source for solo use',
    'Plain .mov, .wav, and .json files you keep forever',
];

const SUPPORTER_TIER_ITEMS = [
    'Signed Mac beta today, plus v1.0 license when tagged',
    'Signed, notarized binaries with automatic updates',
    'Every 1.x update included (not charged again until v2)',
    'No subscription, no account, works offline',
    'Full refund if v1.0 never ships',
];

/** The CueCan for Mac landing page. */
export default function Home() {
    return (
        <>
            <HeroStage />
            <AspectCaptureSection />
            <TranscriptEditorSection />
            <AgentMcpSection />
            <BuiltForMacSection />
            <PricingSection />
            <GuidesBandSection />
        </>
    );
}

function HeroStage() {
    const [aspect, setAspect] = useState<AspectMode>('dual');
    const [framing, setFraming] = useState<FramingPreset>('tall-card');

    const activePreset = FRAMING_PRESETS[framing];

    return (
        <section
            aria-labelledby="hero-heading"
            className="paper-grid relative overflow-hidden bg-paper pt-20 pb-16 text-ink sm:pt-24 sm:pb-20"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(64%_52%_at_50%_0%,rgb(231_117_57/0.11),transparent_72%)]"
            />

            <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <h1
                        id="hero-heading"
                        className="font-display text-[clamp(2.5rem,5.8vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.045em] text-balance text-ink"
                    >
                        Screen recordings people can actually read.
                    </h1>
                    <p className="type-body mx-auto mt-5 max-w-2xl text-pretty text-ink-muted">
                        Snap windows into a smaller 16:9 or 9:16 frame so your subject fills the video without zooming
                        in post.
                    </p>

                    <div className="mt-7 flex flex-col items-center gap-3">
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <a
                                href={DOWNLOAD_URL}
                                className="type-body inline-flex h-12 items-center gap-2.5 rounded-lg bg-ink px-6 font-display font-semibold text-surface transition-[background-color,transform] duration-180 ease-out hover:bg-stage-surface active:translate-y-px"
                            >
                                <DownloadIcon />
                                <span>Download Free Beta</span>
                            </a>
                            <a
                                href={SOURCE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="type-body inline-flex h-12 items-center gap-2.5 rounded-lg border border-rule bg-surface px-6 font-display font-semibold text-ink transition-[border-color,background-color,transform] duration-180 ease-out hover:border-ink/30 hover:bg-paper active:translate-y-px"
                            >
                                <GitHubIcon />
                                <span>View on GitHub</span>
                            </a>
                        </div>
                        <p className="type-ui text-ink-muted">Free beta · Apple silicon, macOS 26+</p>
                    </div>
                </div>

                {/* Interactive above-the-fold viewfinder workbench with classic navy CueCan bird */}
                <div className="relative mt-12 sm:mt-14">
                    <div className="pointer-events-none absolute right-5 bottom-full z-10 -mb-[3px] sm:right-10">
                        <PerchedBird tone="light" className="w-[68px] sm:w-[86px]" />
                    </div>
                    <div className="animate-viewfinder border border-rule bg-surface shadow-[0_28px_60px_-34px_rgb(14_23_46/0.24)]">
                        <div className="flex flex-col gap-3 border-b border-rule px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <div className="flex flex-wrap items-center gap-3">
                                <div
                                    role="tablist"
                                    aria-label="Recording aspect ratio"
                                    className="inline-flex border border-rule bg-paper p-0.5"
                                >
                                    {(
                                        [
                                            { id: 'dual', label: '16:9 + 9:16' },
                                            { id: 'landscape', label: '16:9 Video' },
                                            { id: 'vertical', label: '9:16 Short' },
                                        ] as const
                                    ).map((option) => {
                                        const selected = aspect === option.id;
                                        return (
                                            <button
                                                key={option.id}
                                                type="button"
                                                role="tab"
                                                aria-selected={selected}
                                                onClick={() => setAspect(option.id)}
                                                className={[
                                                    'type-ui tabular cursor-pointer px-3 py-1.5 font-medium transition-[background-color,color] duration-150',
                                                    selected ? 'bg-ink text-surface' : 'text-ink-muted hover:text-ink',
                                                ].join(' ')}
                                            >
                                                {option.label}
                                            </button>
                                        );
                                    })}
                                </div>

                                {aspect === 'landscape' && (
                                    <div
                                        role="tablist"
                                        aria-label="Clip layout preset"
                                        className="inline-flex border border-rule bg-paper p-0.5"
                                    >
                                        {(['tall-card', 'corner-card', 'camera'] as const).map((presetKey) => {
                                            const selected = framing === presetKey;
                                            return (
                                                <button
                                                    key={presetKey}
                                                    type="button"
                                                    role="tab"
                                                    aria-selected={selected}
                                                    onClick={() => setFraming(presetKey)}
                                                    className={[
                                                        'type-ui cursor-pointer px-3 py-1.5 font-medium transition-[background-color,color] duration-150',
                                                        selected
                                                            ? 'bg-signal text-surface'
                                                            : 'text-ink-muted hover:text-ink',
                                                    ].join(' ')}
                                                >
                                                    {FRAMING_PRESETS[presetKey].label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            <p className="type-ui tabular text-ink-muted">
                                {aspect === 'dual' && '1920 × 1080 and 1080 × 1920 from one take'}
                                {aspect === 'landscape' && `1920 × 1080 · ${activePreset.caption}`}
                                {aspect === 'vertical' && '1080 × 1920 · Tall screen with camera card'}
                            </p>
                        </div>

                        <div className="bg-paper/65 p-4 sm:p-8">
                            {aspect === 'dual' && (
                                <div className="grid items-end gap-5 md:grid-cols-[minmax(0,16fr)_minmax(0,5.08fr)] md:gap-8">
                                    <ViewfinderFrame label="Video 16:9" resolution="1920 × 1080">
                                        <img
                                            src={cardFrame}
                                            alt="A 16:9 frame rendered by CueCan showing the screen with the camera as a card at its right edge"
                                            width={960}
                                            height={540}
                                            fetchPriority="high"
                                            className="block h-auto w-full"
                                        />
                                    </ViewfinderFrame>
                                    <ViewfinderFrame label="Short 9:16" resolution="1080 × 1920">
                                        <img
                                            src={shortFrame}
                                            alt="A 9:16 frame rendered by CueCan showing a tall screen recording with the camera as a wide card at the bottom"
                                            width={540}
                                            height={960}
                                            fetchPriority="high"
                                            className="block h-auto w-full"
                                        />
                                    </ViewfinderFrame>
                                </div>
                            )}

                            {aspect === 'landscape' && (
                                <div className="mx-auto max-w-4xl">
                                    <ViewfinderFrame label={`16:9 · ${activePreset.label}`} resolution="1920 × 1080">
                                        <img
                                            src={activePreset.src}
                                            alt={activePreset.alt}
                                            width={960}
                                            height={540}
                                            className="block h-auto w-full"
                                        />
                                    </ViewfinderFrame>
                                </div>
                            )}

                            {aspect === 'vertical' && (
                                <div className="mx-auto max-w-[340px]">
                                    <ViewfinderFrame label="Short 9:16" resolution="1080 × 1920">
                                        <img
                                            src={shortFrame}
                                            alt="A 9:16 frame rendered by CueCan showing a tall screen recording with the camera as a wide card at the bottom"
                                            width={540}
                                            height={960}
                                            className="block h-auto w-full"
                                        />
                                    </ViewfinderFrame>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ViewfinderFrame({
    label,
    resolution,
    children,
}: {
    label: string;
    resolution: string;
    children: React.ReactNode;
}) {
    return (
        <figure className="relative">
            <div className="relative p-2.5 sm:p-3">
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 size-4 border-t-2 border-l-2 border-signal"
                />
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 size-4 border-t-2 border-r-2 border-signal"
                />
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 size-4 border-b-2 border-l-2 border-signal"
                />
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 size-4 border-r-2 border-b-2 border-signal"
                />
                <div className="overflow-hidden border border-rule bg-surface shadow-[0_18px_36px_-22px_rgb(14_23_46/0.28)]">
                    {children}
                </div>
            </div>
            <figcaption className="type-ui tabular mt-2.5 flex items-center justify-between px-2.5 text-ink-muted sm:px-3">
                <span className="font-medium text-ink">{label}</span>
                <span>{resolution}</span>
            </figcaption>
        </figure>
    );
}

function AspectCaptureSection() {
    const [scaleIndex, setScaleIndex] = useState(2);
    const activeScale = SCALE_STOPS[scaleIndex];

    return (
        <section
            id="frame"
            aria-labelledby="capture-heading"
            className="stage-grid scroll-mt-20 bg-stage py-20 text-stage-ink sm:py-28"
        >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-16">
                    <div>
                        <h2 id="capture-heading" className="type-section text-balance text-stage-ink">
                            Frame the shot before you record.
                        </h2>
                        <p className="type-body mt-4 max-w-[54ch] text-stage-muted">
                            If you record a full Retina display, your code ends up tiny. You&rsquo;re stuck cropping and
                            keyframing zooms in an editor, then recording again for Shorts. CueCan puts a 16:9 or 9:16
                            frame on your desktop before you hit record.
                        </p>

                        <dl className="mt-10 divide-y divide-stage-rule border-t border-stage-rule">
                            <div className="py-5">
                                <dt className="type-subhead text-stage-ink">Snap windows to the frame</dt>
                                <dd className="type-body mt-1.5 text-stage-muted">
                                    Pick 16:9, 9:16, or both at once. Drag a window into the frame and it fits edge to
                                    edge, with no black bars or crooked edges.
                                </dd>
                            </div>
                            <div className="py-5">
                                <dt className="type-subhead text-stage-ink">Shrink the frame for bigger text</dt>
                                <dd className="type-body mt-1.5 text-stage-muted">
                                    Resize the frame to 1.5×, 2×, or 3× and the window resizes with it, so code and
                                    menus stay legible at 1080p or 4K, even on a phone.
                                </dd>
                            </div>
                            <div className="py-5">
                                <dt className="type-subhead text-stage-ink">Separate tracks that stay in sync</dt>
                                <dd className="type-body mt-1.5 text-stage-muted">
                                    Screen, camera, mic, and Mac audio save as separate files in one take. You can pause
                                    and resume mid-take, and calibrate lip sync once for your setup.
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div className="border border-stage-rule bg-stage-surface">
                        <div className="flex flex-col gap-3 border-b border-stage-rule px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="type-subhead text-stage-ink">Interactive frame scale</p>
                                <p className="type-ui tabular text-stage-muted">
                                    Capture region: {activeScale.dimensions} ({activeScale.label})
                                </p>
                            </div>
                            <div
                                role="radiogroup"
                                aria-label="Frame capture scale"
                                className="inline-flex self-start border border-stage-rule bg-stage p-0.5"
                            >
                                {SCALE_STOPS.map((stop) => {
                                    const selected = stop.value === scaleIndex;
                                    return (
                                        <button
                                            key={stop.label}
                                            type="button"
                                            role="radio"
                                            aria-checked={selected}
                                            onClick={() => setScaleIndex(stop.value)}
                                            className={[
                                                'type-ui tabular cursor-pointer px-3 py-1 font-medium transition-[background-color,color] duration-150',
                                                selected
                                                    ? 'bg-stage-ink text-stage'
                                                    : 'text-stage-muted hover:text-stage-ink',
                                            ].join(' ')}
                                        >
                                            {stop.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Simulated desktop showing how shrinking the 16:9 frame re-snaps the window */}
                        <div className="p-5 sm:p-6">
                            <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border border-stage-rule bg-stage p-4">
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 top-0 flex h-6 items-center justify-between border-b border-stage-rule bg-stage-surface/90 px-3"
                                >
                                    <span className="size-2 rounded-full bg-stage-muted/40" />
                                    <span className="type-ui tabular text-stage-muted">Desktop</span>
                                </div>

                                <div
                                    className="relative mt-4 flex aspect-video flex-col overflow-hidden border-2 border-signal-bright bg-stage-surface text-stage-ink shadow-[0_24px_48px_-20px_rgb(0_0_0/0.65)] transition-[width] duration-240 ease-out"
                                    style={{ width: `${activeScale.frameWidthPct}%` }}
                                >
                                    <div className="flex shrink-0 items-center justify-between gap-2 border-b border-stage-rule px-3 py-1.5">
                                        <span className="flex items-center gap-1.5" aria-hidden="true">
                                            <span className="size-2 rounded-full bg-stage-rule" />
                                            <span className="size-2 rounded-full bg-stage-rule" />
                                            <span className="size-2 rounded-full bg-stage-rule" />
                                        </span>
                                        <span className="type-ui tabular truncate text-signal-bright">
                                            16:9 · {activeScale.label}
                                        </span>
                                    </div>
                                    <div className="flex flex-1 flex-col justify-center gap-1 px-3 py-2 font-mono sm:px-4">
                                        <p className="type-ui whitespace-nowrap text-stage-muted">$ swift test</p>
                                        <p className="type-ui whitespace-nowrap text-stage-ink">14 passed · 0.08s</p>
                                        <p className="type-ui tabular whitespace-nowrap text-signal-bright">
                                            {activeScale.dimensions}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 border border-stage-rule bg-stage px-4 py-3">
                                <div className="flex items-baseline justify-between gap-3">
                                    <span className="type-ui text-stage-muted">1080p export size</span>
                                    <span className="type-ui tabular font-semibold text-signal-bright">
                                        {activeScale.label} text size
                                    </span>
                                </div>
                                <p className={`mt-1 font-mono text-stage-ink ${activeScale.outputSizeClass}`}>
                                    $ swift test
                                </p>
                            </div>

                            <div className="mt-4 flex flex-col gap-3">
                                <label className="flex flex-col gap-2">
                                    <span className="sr-only">Drag to adjust desktop frame size</span>
                                    <input
                                        type="range"
                                        min={0}
                                        max={3}
                                        step={1}
                                        value={scaleIndex}
                                        onChange={(event) => setScaleIndex(Number(event.target.value))}
                                        className="h-1.5 w-full cursor-pointer accent-signal-bright"
                                    />
                                </label>
                                <p className="type-ui text-stage-muted">{activeScale.note}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function TranscriptEditorSection() {
    const [activeTab, setActiveTab] = useState<InspectorTab>('layouts');

    return (
        <section
            id="editor"
            aria-labelledby="editor-heading"
            className="scroll-mt-20 border-y border-rule bg-surface py-20 sm:py-28"
        >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="max-w-3xl">
                    <h2 id="editor-heading" className="type-section text-balance text-ink">
                        Delete words to cut the video.
                    </h2>
                    <p className="type-body mt-4 max-w-[60ch] text-ink-muted">
                        Scrubbing a timeline for false starts and long pauses usually takes longer than recording.
                        CueCan transcribes your take locally with word-level timing, so you can select a retake or pause
                        in the text and delete it. Your original files aren&rsquo;t touched.
                    </p>
                </div>

                <figure className="mt-10 border border-rule bg-paper p-3 sm:mt-14 sm:p-5">
                    <img
                        src={editorShot}
                        alt="CueCan for Mac editor showing the 16:9 video preview, the transcript with retakes and a 4.7 second silence struck out, and a four-clip timeline underneath"
                        width={1155}
                        height={809}
                        decoding="async"
                        className="block h-auto w-full border border-rule bg-surface shadow-[0_24px_48px_-28px_rgb(14_23_46/0.25)]"
                    />
                </figure>

                {/* Asymmetric interactive clip inspector instead of three generic cards */}
                <div className="mt-10 grid border border-rule lg:mt-14 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)]">
                    <div
                        role="tablist"
                        aria-label="Clip editing controls"
                        className="flex flex-col divide-y divide-rule border-b border-rule lg:border-r lg:border-b-0"
                    >
                        {INSPECTOR_TABS.map((tab) => {
                            const selected = tab.id === activeTab;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={[
                                        'flex flex-1 cursor-pointer flex-col justify-center border-l-[3px] px-6 py-6 text-left transition-[background-color,border-color] duration-180 ease-out',
                                        selected
                                            ? 'border-l-signal bg-paper'
                                            : 'border-l-transparent bg-surface hover:bg-paper/60',
                                    ].join(' ')}
                                >
                                    <span className="type-subhead block text-ink">{tab.title}</span>
                                    <span className="type-body mt-1.5 block text-ink-muted">{tab.summary}</span>
                                    <span
                                        className={[
                                            'type-ui mt-2.5 block transition-colors duration-180 ease-out',
                                            selected ? 'text-signal' : 'text-ink-muted/80',
                                        ].join(' ')}
                                    >
                                        {tab.detail}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div
                        role="tabpanel"
                        className="flex min-h-[420px] items-center justify-center bg-paper p-6 sm:min-h-[460px] sm:p-10"
                    >
                        {activeTab === 'layouts' && (
                            <img
                                src={layoutShot}
                                alt="Layout inspector controls for a clip: Side by side, Card, Camera, or Screen, with position, size, shape, and roundness"
                                width={320}
                                height={418}
                                decoding="async"
                                className="h-auto w-full max-w-[290px] border border-rule bg-surface shadow-[0_20px_40px_-24px_rgb(14_23_46/0.28)]"
                            />
                        )}

                        {activeTab === 'framing' && (
                            <div className="grid w-full max-w-[360px] gap-3">
                                <img
                                    src={bubbleFrame}
                                    alt="A frame with the presenter camera as a compact rounded card in the corner of the screen"
                                    width={960}
                                    height={540}
                                    decoding="async"
                                    className="h-auto w-full border border-rule bg-surface shadow-[0_16px_32px_-20px_rgb(14_23_46/0.25)]"
                                />
                                <img
                                    src={cameraFrame}
                                    alt="A frame cut directly to the presenter camera alone"
                                    width={960}
                                    height={540}
                                    decoding="async"
                                    className="h-auto w-full border border-rule bg-surface shadow-[0_16px_32px_-20px_rgb(14_23_46/0.25)]"
                                />
                            </div>
                        )}

                        {activeTab === 'sound' && (
                            <img
                                src={audioShot}
                                alt="Audio inspector controls: Cleanup set to Natural at 75% and Voice set to Clear at 50%"
                                width={320}
                                height={243}
                                decoding="async"
                                className="h-auto w-full max-w-[340px] border border-rule bg-surface shadow-[0_20px_40px_-24px_rgb(14_23_46/0.28)]"
                            />
                        )}
                    </div>
                </div>

                <p className="type-body mt-8 max-w-[65ch] text-ink-muted">
                    Export 1080p or 4K video, vertical Shorts, and SRT subtitles, or export an FCPXML timeline for Final
                    Cut Pro or DaVinci Resolve.
                </p>
            </div>
        </section>
    );
}

function AgentMcpSection() {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (typeof navigator === 'undefined' || !navigator.clipboard) {
            return;
        }
        void navigator.clipboard.writeText(CONNECT_COMMAND).then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        });
    };

    return (
        <section
            id="agent"
            aria-labelledby="agent-heading"
            className="stage-grid scroll-mt-20 bg-stage py-20 text-stage-ink sm:py-28"
        >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="max-w-3xl">
                    <h2 id="agent-heading" className="type-section text-balance text-stage-ink">
                        Let Claude do the rough cut.
                    </h2>
                    <p className="type-body mt-4 max-w-[60ch] text-stage-muted">
                        Connect Claude Code over the built-in MCP server to cut retakes, remove silences, and fix custom
                        terms directly in your open project.
                    </p>
                </div>

                <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
                    <div className="flex min-w-0 flex-col justify-between border border-stage-rule bg-stage-surface p-6 sm:p-8">
                        <div>
                            <p className="type-ui text-stage-muted">Prompt</p>
                            <p className="type-body mt-2 border-l-2 border-signal-bright pl-4 text-stage-ink">
                                &ldquo;Keep the last take of each line and cut the pauses.&rdquo;
                            </p>

                            <div className="mt-8 border-t border-stage-rule pt-6">
                                <p className="type-ui text-stage-muted">Local MCP tool calls</p>
                                <ol className="mt-3 space-y-2.5 font-mono text-[0.875rem] leading-relaxed text-stage-ink">
                                    <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-stage-rule/70 pb-2">
                                        <span>
                                            <span className="text-signal-bright">cuecan-mac</span> set_vocabulary
                                        </span>
                                        <span className="tabular text-stage-muted">terms synced</span>
                                    </li>
                                    <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-stage-rule/70 pb-2">
                                        <span>
                                            <span className="text-signal-bright">cuecan-mac</span> cut
                                        </span>
                                        <span className="tabular text-stage-muted">2 retakes removed</span>
                                    </li>
                                    <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                        <span>
                                            <span className="text-signal-bright">cuecan-mac</span> remove_silences
                                        </span>
                                        <span className="tabular text-stage-muted">4.7 s pause cut</span>
                                    </li>
                                </ol>
                            </div>
                        </div>

                        <div className="mt-8 border-t border-stage-rule pt-6">
                            <div className="flex items-center justify-between gap-4">
                                <p className="type-ui text-stage-muted">Connect Claude Code</p>
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    className="type-ui cursor-pointer font-medium text-signal-bright transition-colors duration-150 hover:text-stage-ink"
                                >
                                    {copied ? 'Copied' : 'Copy command'}
                                </button>
                            </div>
                            <pre className="mt-2.5 max-w-full overflow-x-auto border border-stage-rule bg-stage px-4 py-3 font-mono text-[0.875rem] leading-relaxed break-words whitespace-pre-wrap text-stage-ink">
                                <code>{CONNECT_COMMAND}</code>
                            </pre>
                        </div>
                    </div>

                    <div className="flex min-w-0 items-center justify-center border border-stage-rule bg-stage-surface p-6 sm:p-8">
                        <img
                            src={transcriptShot}
                            alt="CueCan transcript after the agent edit: a false start, a retake, and 4.7 seconds of silence struck out"
                            width={320}
                            height={280}
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full max-w-[390px] border border-stage-rule bg-surface"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

function BuiltForMacSection() {
    return (
        <section aria-labelledby="built-for-mac-heading" className="border-t border-rule bg-surface py-14 sm:py-18">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <h2 id="built-for-mac-heading" className="type-section text-balance text-ink">
                        Built for Mac.
                    </h2>
                    <Link
                        href="/mac/privacy"
                        className="type-ui inline-flex items-center gap-1.5 font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
                    >
                        <span>Privacy &amp; network details</span>
                        <ArrowRightIcon />
                    </Link>
                </div>

                <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-3">
                    {MAC_NATIVE_FACTS.map((fact) => (
                        <div key={fact.title} className="border-t border-rule pt-4">
                            <h3 className="type-subhead text-ink">{fact.title}</h3>
                            <p className="type-body mt-2 text-ink-muted">{fact.body}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function PricingSection() {
    return (
        <section
            id="pricing"
            aria-labelledby="pricing-heading"
            className="paper-grid scroll-mt-20 border-t border-rule bg-paper py-20 sm:py-28"
        >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="max-w-2xl">
                    <h2 id="pricing-heading" className="type-section text-balance text-ink">
                        Pay once. No subscription.
                    </h2>
                    <p className="type-body mt-4 text-pretty text-ink-muted">
                        Try the signed Mac beta free today, compile from source anytime, or grab an early supporter
                        license before v1.0.
                    </p>
                </div>

                <div className="mt-12 grid border border-rule bg-surface shadow-[0_28px_60px_-34px_rgb(14_23_46/0.24)] lg:grid-cols-2">
                    {/* Free tier: signed rolling beta + self-compiled source */}
                    <div className="flex flex-col justify-between bg-surface p-7 sm:p-10">
                        <div>
                            <div className="flex items-center justify-between gap-3">
                                <p className="type-ui font-display font-semibold text-ink">Free</p>
                                <span className="type-ui text-ink-muted">Beta &amp; GitHub source</span>
                            </div>

                            <div className="mt-4 flex items-baseline gap-2.5">
                                <span className="font-display text-[3rem] leading-none font-bold tracking-[-0.045em] tabular text-ink">
                                    $0
                                </span>
                                <span className="type-ui text-ink-muted">during beta or from source</span>
                            </div>

                            <p className="type-body mt-4 text-ink-muted">
                                Use the signed Mac beta while we polish v1, or build CueCan yourself in Xcode for solo
                                use.
                            </p>

                            <ul className="mt-8 divide-y divide-rule border-t border-rule">
                                {FREE_TIER_ITEMS.map((item) => (
                                    <li key={item} className="type-body flex items-start gap-3 py-3 text-ink">
                                        <CheckIcon className="mt-1 shrink-0 text-ink-muted" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-9 flex flex-wrap items-center gap-3">
                            <a
                                href={DOWNLOAD_URL}
                                className="type-body inline-flex h-12 items-center gap-2.5 rounded-lg border border-rule bg-paper px-5 font-display font-semibold text-ink transition-[border-color,background-color,transform] duration-180 ease-out hover:border-ink/30 hover:bg-surface active:translate-y-px"
                            >
                                <DownloadIcon />
                                <span>Download Free Beta</span>
                            </a>
                            <a
                                href={SOURCE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="type-ui inline-flex h-12 items-center gap-2 px-3 font-display font-semibold text-ink-muted transition-colors duration-150 hover:text-ink"
                            >
                                <GitHubIcon />
                                <span>Source on GitHub</span>
                            </a>
                        </div>
                    </div>

                    {/* Early Supporter tier: dark reference-monitor surface with CueCan signal accent */}
                    <div className="stage-grid relative flex flex-col justify-between border-t border-rule bg-stage p-7 text-stage-ink sm:p-10 lg:border-t-0 lg:border-l lg:border-stage-rule">
                        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-signal-bright" />

                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="type-ui font-display font-semibold text-signal-bright">Early Supporter</p>
                                <span className="type-ui tabular border border-stage-rule bg-stage-surface px-2.5 py-0.5 text-stage-muted">
                                    Save $40 before v1.0
                                </span>
                            </div>

                            <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                <span className="font-display text-[3rem] leading-none font-bold tracking-[-0.045em] tabular text-stage-ink">
                                    $39
                                </span>
                                <span className="type-subhead tabular text-stage-muted line-through">$79</span>
                                <span className="type-ui text-stage-muted">one-time</span>
                            </div>

                            <p className="type-body mt-4 text-stage-muted">
                                Support development today and lock in half off v1.0. You get signed beta builds right
                                away and your v1.0 license as soon as it ships.
                            </p>

                            <ul className="mt-8 divide-y divide-stage-rule border-t border-stage-rule">
                                {SUPPORTER_TIER_ITEMS.map((item) => (
                                    <li key={item} className="type-body flex items-start gap-3 py-3 text-stage-ink">
                                        <CheckIcon className="mt-1 shrink-0 text-signal-bright" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-9">
                            <a
                                href={PURCHASE_URL}
                                className="type-body inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-signal-bright px-6 font-display font-semibold text-stage transition-[background-color,transform] duration-180 ease-out hover:bg-[#f0844a] active:translate-y-px"
                            >
                                <span>Get Early Access for $39</span>
                                <ArrowRightIcon />
                            </a>
                            <p className="type-ui mt-3 text-center text-stage-muted">
                                Apple silicon, macOS 26+ · Moves to $79 once v1.0 is tagged.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="type-ui mt-7 flex flex-col justify-between gap-2 text-ink-muted sm:flex-row sm:items-center">
                    <p>
                        Found a bug?{' '}
                        <a
                            href={ISSUES_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-signal underline decoration-signal/45 underline-offset-3 transition-colors duration-150 hover:text-ink"
                        >
                            GitHub Issues
                        </a>
                        {' · '}Ideas or questions?{' '}
                        <a
                            href={DISCUSSIONS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-signal underline decoration-signal/45 underline-offset-3 transition-colors duration-150 hover:text-ink"
                        >
                            GitHub Discussions
                        </a>
                    </p>
                    <p>Teams of two or more need a per-seat license at v1.0.</p>
                </div>
            </div>
        </section>
    );
}

function GuidesBandSection() {
    return (
        <section aria-labelledby="guides-heading" className="border-t border-rule bg-paper py-14 sm:py-16">
            <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
                <div className="max-w-xl">
                    <h2
                        id="guides-heading"
                        className="font-display text-[1.5rem] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-ink sm:text-[1.75rem]"
                    >
                        Guides for recording and editing.
                    </h2>
                    <p className="type-body mt-2.5 text-ink-muted">
                        Walkthroughs on framing your screen, cutting from the transcript, cleaning up audio, and
                        connecting Claude Code.
                    </p>
                    <Link
                        href="/guides"
                        className="type-body mt-4 inline-flex items-center gap-2 font-display font-semibold text-signal transition-colors duration-150 hover:text-ink"
                    >
                        <span>Browse the guides</span>
                        <ArrowRightIcon />
                    </Link>
                </div>
                <SlateBird className="w-[170px] shrink-0 sm:w-[200px]" />
            </div>
        </section>
    );
}

function DownloadIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 21h14" />
        </svg>
    );
}

function GitHubIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
    );
}

function CheckIcon({ className }: { className?: string }) {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            <path d="M20 6 9 17l-5-5" />
        </svg>
    );
}

function ArrowRightIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M5 12h14" />
            <path d="m13 5 7 7-7 7" />
        </svg>
    );
}
