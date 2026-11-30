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
import timelineShot from '../../images/screen-recorder/timeline.jpg';
import transcriptShot from '../../images/screen-recorder/transcript.jpg';

const SOURCE_URL = 'https://github.com/cuecan/screen-recorder';
const DOWNLOAD_URL = 'https://github.com/cuecan/screen-recorder/releases/latest/download/CueCan.dmg';
const ISSUES_URL = 'https://github.com/cuecan/screen-recorder/issues/new/choose';
const DISCUSSIONS_URL = 'https://github.com/cuecan/screen-recorder/discussions';
const CONNECT_COMMAND = 'claude mcp add cuecan-mac -- /Applications/CueCan.app/Contents/Helpers/cuecan mcp';

type AspectMode = 'landscape' | 'vertical' | 'dual';
type FramingPreset = 'card' | 'corner' | 'camera';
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
    card: {
        label: 'Card',
        src: cardFrame,
        alt: 'A 16:9 frame rendered by CueCan showing the screen with the presenter camera as a tall card on the right edge',
        caption: 'Screen with presenter card on the right edge',
    },
    corner: {
        label: 'Corner',
        src: bubbleFrame,
        alt: 'A 16:9 frame rendered by CueCan showing the full screen with a compact rounded camera card in the bottom corner',
        caption: 'Full-width screen with compact corner camera',
    },
    camera: {
        label: 'Camera only',
        src: cameraFrame,
        alt: 'A 16:9 frame rendered by CueCan showing the presenter camera alone',
        caption: 'Direct cut to presenter camera alone',
    },
};

const SCALE_STOPS = [
    {
        value: 0,
        label: '1×',
        dimensions: '1920 × 1080',
        frameWidthPct: 92,
        outputSizeClass: 'text-[0.875rem]',
        note: 'Full desktop capture at native scale.',
    },
    {
        value: 1,
        label: '1.5×',
        dimensions: '1280 × 720',
        frameWidthPct: 78,
        outputSizeClass: 'text-[1.0625rem]',
        note: 'Window re-snaps tighter so body text reads cleanly on laptops.',
    },
    {
        value: 2,
        label: '2×',
        dimensions: '960 × 540',
        frameWidthPct: 64,
        outputSizeClass: 'text-[1.0625rem] font-semibold',
        note: 'Crisp terminal and code readability with zero post-production zoom.',
    },
    {
        value: 3,
        label: '3×',
        dimensions: '640 × 360',
        frameWidthPct: 52,
        outputSizeClass: 'text-[1.0625rem] font-bold tracking-[-0.01em]',
        note: 'Tight UI focus that stays sharp even on phone screens.',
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
        summary: 'Switch any clip between side by side, floating card, camera only, or screen only.',
        detail: 'Every clip keeps its own position, size, shape, and corner radius without re-recording.',
    },
    {
        id: 'framing',
        title: 'Framing',
        summary: 'Move the camera card, zoom the lens, or cut straight to yourself on camera.',
        detail: 'Shift attention from a full-screen walkthrough to a direct point in one click.',
    },
    {
        id: 'sound',
        title: 'Sound',
        summary: 'Reduce room noise, shape voice clarity, and hit YouTube loudness targets.',
        detail: 'Microphone and Mac system audio stay on separate tracks so levels stay balanced.',
    },
];

const CAPABILITY_LEDGER = [
    {
        group: 'Record',
        items: [
            '16:9, 9:16, or both simultaneously',
            'Windows snap flush to the frame',
            'Bigger text at 1.5×, 2×, or 3×',
            'Screen with camera, or camera alone',
            'Live preview of the video and Short',
            'Pause and resume mid-take',
            'Separate files for screen, camera, mic, and Mac sound',
            'Lip sync measured once for your gear',
        ],
    },
    {
        group: 'Edit',
        items: [
            'Transcribed locally on your Mac',
            'Word-level timing on every take',
            'Cut words and pauses in the transcript',
            'Fix misheard words directly',
            'Remove silences in one pass',
            'Trim, split, and speed up clips',
            'Hold the screen on a single frame',
            'Non-destructive undo at any point',
        ],
    },
    {
        group: 'Look and sound',
        items: [
            'Side by side, card, camera, or screen',
            'Move, resize, and reshape the card',
            'Backdrops, inset, and rounded corners',
            'Animated captions in two styles',
            'Room noise cleanup and voice tone',
            'Loudness leveled for YouTube',
            'Adjust lip sync on any take',
        ],
    },
    {
        group: 'Export',
        items: [
            'MP4 at 1080p or 4K',
            'HEVC or H.264 encoding',
            'Video and Short from one take',
            'SRT subtitles and plain transcript',
            'Timeline for Final Cut Pro or DaVinci Resolve',
        ],
    },
];

const PRIVACY_PILLARS = [
    {
        title: 'Signed and notarized',
        body: 'Signed with Developer ID (Jelled Media, LLC), Hardened Runtime, and notarized by Apple. No account, no sign-in, no cloud uploads, no analytics, and no crash reporting.',
    },
    {
        title: 'Plain files in ~/Movies/CueCan',
        body: 'Recordings and edits live in a regular folder on your Mac as .mov, .wav, and .json files. Your original recordings are never modified.',
    },
    {
        title: 'Works completely offline',
        body: 'Once the local speech models download on first use, turn off Wi-Fi or block CueCan in Little Snitch or LuLu. Recording, voice cleanup, transcription, editing, and exporting all run offline.',
    },
    {
        title: 'Optional Accessibility access',
        body: 'Accessibility permission is optional and is only used to snap windows you drag into the capture frame. CueCan never reads or logs keystrokes and does not request Input Monitoring.',
    },
];

const BETA_TERMS = [
    'Free 30-day beta builds',
    'Free beta updates',
    'One-time purchase at 1.0 (price TBD)',
    'Source-available on GitHub',
    'Free to build from source for solo creators',
    'Per-seat team licenses at 1.0',
];

/** The CueCan for Mac landing page. */
export default function Home() {
    return (
        <>
            <HeroStage />
            <AspectCaptureSection />
            <TranscriptEditorSection />
            <AgentMcpSection />
            <CapabilityLedgerSection />
            <PrivacyTrustSection />
            <ClosingBandSection />
        </>
    );
}

function HeroStage() {
    const [aspect, setAspect] = useState<AspectMode>('dual');
    const [framing, setFraming] = useState<FramingPreset>('card');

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
                        className="font-display text-[clamp(2.75rem,6.6vw,5.5rem)] leading-[0.96] font-bold tracking-[-0.045em] text-balance text-ink"
                    >
                        Frame the shot before you hit record.
                    </h1>
                    <p className="type-body mx-auto mt-5 max-w-2xl text-pretty text-ink-muted">
                        A standalone native Mac screen recorder and transcript editor. Place a calibrated 16:9 or 9:16
                        frame on your desktop, drop in a window, and hit record.
                    </p>

                    <div className="mt-7 flex flex-col items-center gap-3">
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <a
                                href={DOWNLOAD_URL}
                                className="type-body inline-flex h-12 items-center gap-2.5 rounded-lg bg-ink px-6 font-display font-semibold text-surface transition-[background-color,transform] duration-180 ease-out hover:bg-stage-surface active:translate-y-px"
                            >
                                <DownloadIcon />
                                <span>Download free beta</span>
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
                        <p className="type-ui text-ink-muted">Apple silicon, macOS 26 or later.</p>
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
                                        aria-label="Camera framing preset"
                                        className="inline-flex border border-rule bg-paper p-0.5"
                                    >
                                        {(['card', 'corner', 'camera'] as const).map((presetKey) => {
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
                            Drag smaller so code stays sharp.
                        </h2>
                        <p className="type-body mt-4 max-w-[54ch] text-stage-muted">
                            Most recorders capture your whole display and leave the cropping for post. CueCan frames the
                            exact aspect ratio on your desktop before you record.
                        </p>

                        <dl className="mt-10 divide-y divide-stage-rule border-t border-stage-rule">
                            <div className="py-5">
                                <dt className="type-subhead text-stage-ink">Snap any window to the ratio</dt>
                                <dd className="type-body mt-1.5 text-stage-muted">
                                    Pick 16:9, 9:16, or both. Drop a window inside the frame and it aligns flush to the
                                    edges with no black bars or crooked borders.
                                </dd>
                            </div>
                            <div className="py-5">
                                <dt className="type-subhead text-stage-ink">Shrink the frame for bigger text</dt>
                                <dd className="type-body mt-1.5 text-stage-muted">
                                    UI or code looking tiny? Drag the frame smaller to record at 1.5×, 2×, or 3×. The
                                    window underneath re-snaps to the new bounds so exported text stays sharp.
                                </dd>
                            </div>
                            <div className="py-5">
                                <dt className="type-subhead text-stage-ink">Clean multi-track takes</dt>
                                <dd className="type-body mt-1.5 text-stage-muted">
                                    Screen, camera, microphone, and Mac system audio record as separate tracks in one
                                    pass, with lip sync measured once for your gear.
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
                                    <div className="flex flex-1 flex-col justify-center gap-1.5 px-3 py-2 font-mono sm:px-4">
                                        <p className="type-ui truncate text-stage-muted">
                                            $ cuecan record --aspect 16:9
                                        </p>
                                        <p className="type-ui truncate text-stage-ink">window: snapped flush</p>
                                        <p className="type-ui truncate text-signal-bright">
                                            scale: {activeScale.label} ({activeScale.dimensions})
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 border border-stage-rule bg-stage px-4 py-3">
                                <div className="flex items-baseline justify-between gap-3">
                                    <span className="type-ui text-stage-muted">1080p export readability</span>
                                    <span className="type-ui tabular font-semibold text-signal-bright">
                                        {activeScale.label} crisp text
                                    </span>
                                </div>
                                <p className={`mt-1 font-mono text-stage-ink ${activeScale.outputSizeClass}`}>
                                    $ claude mcp add cuecan-mac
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

                        <div className="border-t border-stage-rule bg-stage px-5 py-3.5">
                            <p className="type-ui text-stage-muted">
                                [Placeholder: short looping screen capture of a Mac window snapping into the live CueCan
                                frame goes here]
                            </p>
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
                        Cut words instead of waveforms.
                    </h2>
                    <p className="type-body mt-4 max-w-[60ch] text-ink-muted">
                        CueCan transcribes locally on your Mac and times every word. Cut false starts and silences right
                        in the transcript. Every edit is non-destructive, so your original recording is never touched.
                    </p>
                </div>

                <figure className="mt-10 border border-rule bg-paper p-3 sm:mt-14 sm:p-5">
                    <img
                        src={editorShot}
                        alt="CueCan for Mac editor showing the 16:9 video preview, the transcript with retakes and a 4.7 second silence struck out, and a four-clip timeline underneath"
                        width={1251}
                        height={808}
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

                    <div role="tabpanel" className="grid place-items-center bg-paper p-6 sm:p-10">
                        <div
                            aria-hidden={activeTab !== 'layouts'}
                            className={[
                                'col-start-1 row-start-1 flex w-full items-center justify-center transition-opacity duration-180 ease-out',
                                activeTab === 'layouts'
                                    ? 'visible opacity-100'
                                    : 'pointer-events-none invisible opacity-0',
                            ].join(' ')}
                        >
                            <img
                                src={layoutShot}
                                alt="Layout inspector controls for a clip: Side by side, Card, Camera, or Screen, with position, size, shape, and roundness"
                                width={320}
                                height={418}
                                decoding="async"
                                className="h-auto w-full max-w-[290px] border border-rule bg-surface shadow-[0_20px_40px_-24px_rgb(14_23_46/0.28)]"
                            />
                        </div>

                        <div
                            aria-hidden={activeTab !== 'framing'}
                            className={[
                                'col-start-1 row-start-1 flex w-full items-center justify-center transition-opacity duration-180 ease-out',
                                activeTab === 'framing'
                                    ? 'visible opacity-100'
                                    : 'pointer-events-none invisible opacity-0',
                            ].join(' ')}
                        >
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
                        </div>

                        <div
                            aria-hidden={activeTab !== 'sound'}
                            className={[
                                'col-start-1 row-start-1 flex w-full items-center justify-center transition-opacity duration-180 ease-out',
                                activeTab === 'sound'
                                    ? 'visible opacity-100'
                                    : 'pointer-events-none invisible opacity-0',
                            ].join(' ')}
                        >
                            <img
                                src={audioShot}
                                alt="Audio inspector controls: Cleanup set to Natural at 75% and Voice set to Clear at 50%"
                                width={320}
                                height={243}
                                decoding="async"
                                className="h-auto w-full max-w-[340px] border border-rule bg-surface shadow-[0_20px_40px_-24px_rgb(14_23_46/0.28)]"
                            />
                        </div>
                    </div>
                </div>

                <p className="type-body mt-8 max-w-[65ch] text-ink-muted">
                    Export 1080p or 4K video with subtitles, export the vertical Short from the same take, or hand off a
                    timeline to Final Cut Pro and DaVinci Resolve.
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
                        Optionally hand the rough cut to your agent.
                    </h2>
                    <p className="type-body mt-4 max-w-[60ch] text-stage-muted">
                        CueCan works completely on its own without an AI agent or a cuecan.com account. When you want to
                        move faster through a rough take, its optional local MCP server lets an agent like Claude edit
                        the same open take on your Mac.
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

                <figure className="mt-6 border border-stage-rule bg-stage-surface p-4 sm:p-6">
                    <img
                        src={timelineShot}
                        alt="The CueCan timeline after the cut: four clips with each spoken word aligned under its waveform"
                        width={1000}
                        height={200}
                        decoding="async"
                        className="block h-auto w-full border border-stage-rule bg-surface"
                    />
                    <figcaption className="type-ui mt-3 text-stage-muted">
                        Resulting four-clip timeline with word-timed waveforms, ready to review or export.
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}

function CapabilityLedgerSection() {
    return (
        <section aria-labelledby="ledger-heading" className="bg-paper py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <h2 id="ledger-heading" className="type-section text-ink">
                    Everything built into CueCan.
                </h2>

                <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {CAPABILITY_LEDGER.map(({ group, items }) => (
                        <div key={group} className="border-t border-ink pt-5">
                            <h3 className="type-subhead text-ink">{group}</h3>
                            <ul className="mt-4 space-y-2.5">
                                {items.map((item) => (
                                    <li key={item} className="type-body text-ink-muted">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function PrivacyTrustSection() {
    return (
        <section aria-labelledby="privacy-heading" className="border-t border-rule bg-surface py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="max-w-3xl">
                    <h2 id="privacy-heading" className="type-section text-balance text-ink">
                        Private, local, and auditable.
                    </h2>
                    <p className="type-body mt-4 max-w-[62ch] text-ink-muted">
                        Your recordings, voice tracks, and transcripts stay on your Mac. The{' '}
                        <a
                            href={SOURCE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-signal underline decoration-signal/45 underline-offset-3 transition-colors duration-150 hover:text-ink"
                        >
                            source code is public on GitHub
                        </a>{' '}
                        so you or your agent can inspect every line and verify that nothing leaves your machine.
                    </p>
                </div>

                <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                    {PRIVACY_PILLARS.map((pillar) => (
                        <div key={pillar.title} className="border-t border-rule pt-5">
                            <h3 className="type-subhead text-ink">{pillar.title}</h3>
                            <p className="type-body mt-2.5 text-ink-muted">{pillar.body}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-10">
                    <Link
                        href="/mac/privacy"
                        className="type-body inline-flex items-center gap-2 font-display font-semibold text-signal transition-colors duration-150 hover:text-ink"
                    >
                        <span>See the exact network requests CueCan can make</span>
                        <ArrowRightIcon />
                    </Link>
                </div>
            </div>
        </section>
    );
}

function ClosingBandSection() {
    return (
        <section aria-labelledby="beta-pricing-heading" className="border-t border-rule bg-paper">
            <div className="mx-auto grid max-w-6xl divide-y divide-rule px-5 sm:px-8 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
                <div className="py-16 lg:py-24 lg:pr-12">
                    <h2 id="beta-pricing-heading" className="type-section text-balance text-ink">
                        Source-available. One-time purchase at 1.0.
                    </h2>
                    <p className="type-body mt-4 max-w-[56ch] text-ink-muted">
                        Official signed and notarized beta builds are free for everyone, including companies. Each beta
                        build records new takes for 30 days, and beta updates are free. Everything you already recorded
                        stays openable, editable, and exportable.
                    </p>
                    <p className="type-body mt-3 max-w-[56ch] text-ink-muted">
                        At 1.0, official builds will be a one-time purchase with no subscription (price TBD), skipping
                        the Xcode build setup and including automatic updates. Solo individuals can compile the{' '}
                        <a
                            href={SOURCE_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-signal underline decoration-signal/45 underline-offset-3 transition-colors duration-150 hover:text-ink"
                        >
                            source on GitHub
                        </a>{' '}
                        and use it however they like, even on monetized channels. Companies and organizations (more than
                        one person) need a paid license per seat at 1.0 even when compiling from source.
                    </p>

                    <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                        {BETA_TERMS.map((term) => (
                            <li key={term} className="type-body flex items-center gap-2.5 text-ink">
                                <span aria-hidden="true" className="size-1.5 shrink-0 bg-signal" />
                                <span>{term}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-9">
                        <a
                            href={DOWNLOAD_URL}
                            className="type-body inline-flex h-12 items-center gap-2.5 rounded-lg bg-ink px-6 font-display font-semibold text-surface transition-[background-color,transform] duration-180 ease-out hover:bg-stage-surface active:translate-y-px"
                        >
                            <DownloadIcon />
                            <span>Download beta for Mac</span>
                        </a>
                        <p className="type-ui mt-4 text-ink-muted">
                            Found a bug?{' '}
                            <a
                                href={ISSUES_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-signal underline decoration-signal/45 underline-offset-3 transition-colors duration-150 hover:text-ink"
                            >
                                Report it on GitHub Issues
                            </a>
                            . Feature ideas or questions?{' '}
                            <a
                                href={DISCUSSIONS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-signal underline decoration-signal/45 underline-offset-3 transition-colors duration-150 hover:text-ink"
                            >
                                Join GitHub Discussions
                            </a>
                            .
                        </p>
                    </div>
                </div>

                <div className="flex flex-col justify-between py-16 lg:py-24 lg:pl-12">
                    <div>
                        <h2 className="type-section text-balance text-ink">Guides to get the most out of CueCan.</h2>
                        <p className="type-body mt-4 max-w-[52ch] text-ink-muted">
                            Short walkthroughs covering aspect-first framing, transcript editing, clip layouts, audio
                            cleanup, and handing rough cuts to Claude Code over local MCP.
                        </p>
                    </div>

                    <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
                        <Link
                            href="/guides"
                            className="type-body inline-flex items-center gap-2 font-display font-semibold text-signal transition-colors duration-150 hover:text-ink"
                        >
                            <span>Browse the guides</span>
                            <ArrowRightIcon />
                        </Link>
                        <SlateBird className="w-[210px] shrink-0 sm:w-[230px]" />
                    </div>
                </div>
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
