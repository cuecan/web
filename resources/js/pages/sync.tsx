import { Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

import { BrandMark } from '@/components/brand-mark';
import { PerchedBird } from '@/components/illustrations';

/**
 * The signal CueCan for Mac looks and listens for. The Mac app finds the beep
 * by its pitch (RecorderKit's `SyncSignal`), so change the two together.
 */
const BEEP_HERTZ = 3000;
const BEEP_SECONDS = 0.15;
const FLASH_SECONDS = 0.3;

/**
 * Seconds from one flash to the next. Uneven gaps make flashes land at
 * different offsets between camera frames so the Mac's readings average out
 * cleanly instead of rounding the same way every time.
 */
const GAPS = [1.83, 2.11, 1.97, 2.29, 2.03, 1.89, 2.21];

/** Seconds after pressing Start before the first flash, to raise the phone. */
const LEAD_SECONDS = 3;

/**
 * Converts a scheduled audio clock time (`at`) to `performance.now()` seconds
 * so visual flashes stay locked to when sound leaves the speaker.
 */
function heardAt(context: AudioContext, at: number): number {
    const stamp = context.getOutputTimestamp?.();

    if (stamp?.contextTime && stamp.performanceTime) {
        return stamp.performanceTime / 1000 + (at - stamp.contextTime);
    }

    return (
        performance.now() / 1000 +
        (at - context.currentTime) +
        (context.outputLatency || 0) +
        (context.baseLatency || 0)
    );
}

/** Plays a 3 kHz tone at full strength at `at`, with no fade-in. */
function beep(context: AudioContext, at: number) {
    const tone = context.createOscillator();
    tone.frequency.value = BEEP_HERTZ;
    tone.connect(context.destination);
    tone.start(at);
    tone.stop(at + BEEP_SECONDS);
}

const CALIBRATION_STEPS = [
    {
        number: '1',
        body: (
            <>
                On your Mac, open <strong className="font-semibold text-ink">Settings → Recording → Lip sync</strong>{' '}
                and choose <strong className="font-semibold text-ink">Calibrate&hellip;</strong>
            </>
        ),
    },
    {
        number: '2',
        body: 'Turn this phone up all the way, and switch silent mode off.',
    },
    {
        number: '3',
        body: 'Press Start, then hold the screen up to your camera until your Mac confirms the reading.',
    },
];

/**
 * The standalone phone calibrator page opened by CueCan for Mac's QR code.
 * Everything up to the Start button fits cleanly on a phone's first screen.
 */
export default function Sync() {
    const [context, setContext] = useState<AudioContext | null>(null);

    // Both Web Audio and fullscreen must start directly inside the tap handler.
    function start() {
        const audio = new AudioContext();
        void audio.resume();

        // Web Audio follows an iPhone's silent switch unless marked playback.
        const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
        if (session) {
            session.type = 'playback';
        }

        void document.documentElement.requestFullscreen?.().catch(() => {});
        setContext(audio);
    }

    function stop() {
        if (document.fullscreenElement) {
            void document.exitFullscreen().catch(() => {});
        }

        void context?.close();
        setContext(null);
    }

    return (
        <>
            <div className="paper-grid min-h-svh bg-paper text-ink">
                <main className="mx-auto flex min-h-svh max-w-[480px] flex-col px-5 pt-5 pb-10 sm:pt-8">
                    <header className="flex items-center justify-between gap-4">
                        <Link
                            href="/"
                            aria-label="CueCan home"
                            className="inline-flex items-center gap-2 font-display text-[1.25rem] font-bold tracking-[-0.03em] text-ink transition-opacity duration-150 hover:opacity-85"
                        >
                            <BrandMark tone="light" className="size-6 shrink-0" />
                            <span>CueCan</span>
                        </Link>

                        <span className="type-ui tabular text-ink-muted">3 kHz · Lip sync</span>
                    </header>

                    <SignalPreview />

                    <h1 className="font-display text-[clamp(2rem,7vw,2.75rem)] leading-[1.02] font-bold tracking-[-0.04em] text-balance text-ink">
                        Calibrate lip sync
                    </h1>
                    <p className="type-body mt-3 text-pretty text-ink-muted">
                        Cameras often lag a few frames behind your microphone. This screen flashes white and plays a 3
                        kHz tone at the same instant so CueCan for Mac can measure the delay once and line them up.
                    </p>

                    <button
                        type="button"
                        onClick={start}
                        className="type-body mt-6 inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-ink px-6 font-display font-semibold text-surface transition-[background-color,transform] duration-180 ease-out hover:bg-stage-surface active:translate-y-px"
                    >
                        <span>Start calibration signal</span>
                    </button>

                    <ol className="mt-8 divide-y divide-rule border-y border-rule bg-surface">
                        {CALIBRATION_STEPS.map((step) => (
                            <li key={step.number} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3 px-4 py-4">
                                <span className="type-ui tabular pt-0.5 font-display font-semibold text-signal">
                                    {step.number}
                                </span>
                                <span className="type-body text-ink-muted">{step.body}</span>
                            </li>
                        ))}
                    </ol>

                    <div className="mt-auto space-y-2.5 pt-8">
                        <p className="type-ui text-ink-muted">
                            You have 3 seconds after pressing Start to raise your phone. Flashes repeat at slightly
                            uneven intervals around two seconds so readings average cleanly across your camera&rsquo;s
                            frame rate.
                        </p>
                        <p className="type-ui text-ink-muted">
                            Skip this tool if flashing lights affect you. Nothing is recorded or uploaded from this
                            phone.
                        </p>
                    </div>
                </main>

                {context && <Signal context={context} onStop={stop} />}
            </div>
        </>
    );
}

/** Miniature optical preview of the synchronized white flash and 3 kHz acoustic pulse. */
function SignalPreview() {
    return (
        <div className="relative mt-16 mb-6">
            <div className="pointer-events-none absolute right-4 bottom-full z-10 -mb-[3px]">
                <PerchedBird tone="light" className="w-[54px]" />
            </div>

            <div
                aria-hidden="true"
                className="stage-grid relative flex h-32 items-center justify-center gap-6 border border-stage-rule bg-stage px-5"
            >
                <span className="pointer-events-none absolute top-2 left-2 size-3 border-t-2 border-l-2 border-signal-bright/80" />
                <span className="pointer-events-none absolute top-2 right-2 size-3 border-t-2 border-r-2 border-signal-bright/80" />
                <span className="pointer-events-none absolute bottom-2 left-2 size-3 border-b-2 border-l-2 border-signal-bright/80" />
                <span className="pointer-events-none absolute right-2 bottom-2 size-3 border-r-2 border-b-2 border-signal-bright/80" />

                <div className="flex h-20 w-12 items-center justify-center rounded-[10px] border-2 border-stage-rule bg-stage-surface p-1">
                    <div className="cc-sync-screen size-full rounded-[6px] bg-stage-surface" />
                </div>

                <svg width="34" height="34" viewBox="0 0 36 36" fill="none" className="text-signal-bright">
                    <path
                        d="M5 14v8h5l6 5V9l-6 5H5Z"
                        fill="currentColor"
                        fillOpacity="0.2"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                    <path
                        className="cc-sync-wave"
                        d="M21.5 13.5a6.5 6.5 0 0 1 0 9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                    <path
                        className="cc-sync-wave"
                        d="M25.5 9.5a12 12 0 0 1 0 17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                </svg>
            </div>
        </div>
    );
}

/**
 * Full-screen flashing signal painted straight from `requestAnimationFrame`
 * (outside React state) so a render never delays a flash.
 */
function Signal({ context, onStop }: { context: AudioContext; onStop: () => void }) {
    const screen = useRef<HTMLButtonElement>(null);
    const hint = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onStop();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onStop]);

    useEffect(() => {
        let next = context.currentTime + LEAD_SECONDS;
        let count = 0;
        let frame = 0;
        let lock: WakeLockSentinel | undefined;

        void navigator.wakeLock
            ?.request('screen')
            .then((sentinel) => {
                lock = sentinel;
            })
            .catch(() => {});

        beep(context, next);

        const paint = () => {
            const now = performance.now() / 1000;
            const flashAt = heardAt(context, next);
            const lit = now >= flashAt && now < flashAt + FLASH_SECONDS;

            if (screen.current && hint.current) {
                screen.current.style.backgroundColor = lit ? '#fff' : '#000';
                hint.current.style.visibility = lit ? 'hidden' : 'visible';
            }

            if (now >= flashAt + FLASH_SECONDS) {
                next += GAPS[count % GAPS.length];
                count += 1;
                beep(context, next);
            }

            frame = requestAnimationFrame(paint);
        };

        frame = requestAnimationFrame(paint);

        return () => {
            cancelAnimationFrame(frame);
            void lock?.release();
        };
    }, [context]);

    return (
        <button
            ref={screen}
            type="button"
            onClick={onStop}
            aria-label="Stop calibration signal"
            className="fixed inset-0 z-50 flex h-dvh w-full cursor-pointer items-end justify-center bg-black px-6 pb-10"
        >
            <span ref={hint} className="type-ui text-stage-muted/65">
                Hold this screen up to your camera. Tap anywhere to stop.
            </span>
        </button>
    );
}
