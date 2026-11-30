import { Link } from '@inertiajs/react';

const SOURCE_URL = 'https://github.com/cuecan/screen-recorder';

const PERMISSIONS = [
    {
        name: 'Screen Recording',
        required: 'Required for screen capture',
        detail: 'Captures the display region inside your chosen 16:9 or 9:16 frame.',
    },
    {
        name: 'Camera',
        required: 'Required for camera capture',
        detail: 'Records your webcam as a separate local video track.',
    },
    {
        name: 'Microphone',
        required: 'Required for voice capture',
        detail: 'Records your microphone raw as 48 kHz mono for local cleanup and transcription.',
    },
    {
        name: 'Accessibility',
        required: 'Optional',
        detail: 'Used only to snap windows you drag into the capture frame. CueCan never reads or logs keystrokes and does not request Input Monitoring.',
    },
];

const NETWORK_REQUESTS = [
    {
        endpoint: 'https://cuecan.com/mac/appcast.xml',
        when: 'About once a day (Sparkle)',
        detail: 'Checks whether a newer CueCan release is available. Sparkle system profiling is turned off, so no hardware specs or macOS diagnostics are attached.',
    },
    {
        endpoint: 'https://cuecan.com/mac/news.json',
        when: 'At most once a day',
        detail: 'Checks for an optional one-line notice shown in the Projects sidebar. Sends no cookies and includes one random UUID header (X-CueCan-Install) generated on your Mac and stored in app preferences. Deleting preferences creates a new one. cuecan.com records that random ID, country, and app version without storing your IP address, solely to count active copies.',
    },
    {
        endpoint: 'https://huggingface.co',
        when: 'Once on first use',
        detail: 'Downloads the three local speech models used for on-Mac transcription, vocabulary boosting, and SHA-256 verified word timing. Once downloaded, they stay cached on your Mac.',
    },
];

/** Privacy and network transparency page for CueCan for Mac (`/mac/privacy`). */
export default function MacPrivacy() {
    return (
        <article className="bg-surface">
            <header className="border-b border-rule bg-paper pt-10 pb-10 sm:pt-14 sm:pb-12">
                <div className="mx-auto max-w-4xl px-5 sm:px-8">
                    <Link
                        href="/"
                        className="type-ui inline-flex items-center gap-2 font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
                    >
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M19 12H5" />
                            <path d="m12 19-7-7 7-7" />
                        </svg>
                        <span>CueCan for Mac</span>
                    </Link>

                    <h1 className="mt-6 font-display text-[clamp(2.25rem,4.6vw,3.4rem)] leading-[1.03] font-bold tracking-[-0.04em] text-balance text-ink">
                        What CueCan for Mac sends
                    </h1>
                    <p className="type-body mt-4 max-w-[62ch] text-pretty text-ink-muted">
                        CueCan for Mac records, cleans up voice audio, transcribes, edits, and exports locally on your
                        Mac. Your video, audio, and transcripts stay on your drive and are never uploaded.
                    </p>
                    <p className="type-ui mt-5 text-ink-muted">Last updated: November 29, 2026</p>
                </div>
            </header>

            <div className="mx-auto max-w-4xl space-y-14 px-5 py-12 sm:px-8 sm:py-16">
                <section aria-labelledby="local-posture-heading">
                    <h2 id="local-posture-heading" className="type-section text-ink">
                        Signed, local, and offline-ready
                    </h2>
                    <dl className="mt-6 divide-y divide-rule border-y border-rule">
                        <div className="grid gap-2 py-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8">
                            <dt className="type-subhead text-ink">Source-available on GitHub</dt>
                            <dd className="type-body text-ink-muted">
                                The{' '}
                                <a
                                    href={SOURCE_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-ink underline decoration-signal-bright/70 decoration-2 underline-offset-3 transition-colors duration-150 hover:text-signal"
                                >
                                    source code is public on GitHub
                                </a>{' '}
                                under the CueCan Source-Available License, so you or your agent can inspect every file
                                and verify the permissions and network calls listed below.
                            </dd>
                        </div>
                        <div className="grid gap-2 py-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8">
                            <dt className="type-subhead text-ink">Signed and notarized</dt>
                            <dd className="type-body text-ink-muted">
                                Official builds are signed with Developer ID (Jelled Media, LLC), built with the
                                Hardened Runtime, and notarized by Apple. There is no account, no sign-in, no cloud
                                storage, no analytics, and no crash reporting.
                            </dd>
                        </div>
                        <div className="grid gap-2 py-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8">
                            <dt className="type-subhead text-ink">Plain files on disk</dt>
                            <dd className="type-body text-ink-muted">
                                Projects live in a regular folder at{' '}
                                <code className="rounded border border-rule bg-paper px-1.5 py-0.5 font-mono text-[0.875rem] text-ink">
                                    ~/Movies/CueCan
                                </code>{' '}
                                as standard{' '}
                                <code className="rounded border border-rule bg-paper px-1.5 py-0.5 font-mono text-[0.875rem] text-ink">
                                    .mov
                                </code>
                                ,{' '}
                                <code className="rounded border border-rule bg-paper px-1.5 py-0.5 font-mono text-[0.875rem] text-ink">
                                    .wav
                                </code>
                                , and{' '}
                                <code className="rounded border border-rule bg-paper px-1.5 py-0.5 font-mono text-[0.875rem] text-ink">
                                    .json
                                </code>{' '}
                                files. Original recordings are never modified.
                            </dd>
                        </div>
                        <div className="grid gap-2 py-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8">
                            <dt className="type-subhead text-ink">Works offline</dt>
                            <dd className="type-body text-ink-muted">
                                Once the local speech models are downloaded on your Mac, you can turn off Wi-Fi or block
                                CueCan completely in Little Snitch or LuLu. Recording, voice cleanup, transcription,
                                editing, and exporting all work offline.
                            </dd>
                        </div>
                    </dl>
                </section>

                <section aria-labelledby="permissions-heading">
                    <h2 id="permissions-heading" className="type-section text-ink">
                        macOS permissions
                    </h2>
                    <p className="type-body mt-3 max-w-[64ch] text-ink-muted">
                        Screen recorders ask for sensitive macOS permissions. Here is what each one does in CueCan.
                    </p>
                    <dl className="mt-6 divide-y divide-rule border-y border-rule">
                        {PERMISSIONS.map((permission) => (
                            <div
                                key={permission.name}
                                className="grid gap-2 py-5 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8"
                            >
                                <div>
                                    <dt className="type-subhead text-ink">{permission.name}</dt>
                                    <p className="type-ui mt-0.5 text-signal">{permission.required}</p>
                                </div>
                                <dd className="type-body text-ink-muted">{permission.detail}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section aria-labelledby="network-requests-heading">
                    <h2 id="network-requests-heading" className="type-section text-ink">
                        The three network requests CueCan can make
                    </h2>
                    <p className="type-body mt-3 max-w-[64ch] text-ink-muted">
                        CueCan makes no background telemetry calls. Every network request the current app can initiate
                        is listed below.
                    </p>

                    <ol className="mt-6 divide-y divide-rule border-y border-rule">
                        {NETWORK_REQUESTS.map((request, index) => (
                            <li key={request.endpoint} className="py-6">
                                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                    <p className="font-mono text-[0.875rem] font-semibold break-all text-ink">
                                        {index + 1}. {request.endpoint}
                                    </p>
                                    <span className="type-ui text-signal">{request.when}</span>
                                </div>
                                <p className="type-body mt-2.5 max-w-[65ch] text-ink-muted">{request.detail}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section aria-labelledby="turning-it-off-heading" className="space-y-6">
                    <div>
                        <h2 id="turning-it-off-heading" className="type-section text-ink">
                            Turning automatic checks off
                        </h2>
                        <p className="type-body mt-3 max-w-[65ch] text-ink-muted">
                            In CueCan Settings, turn off{' '}
                            <strong className="font-semibold text-ink">Check for updates and news</strong>. That single
                            toggle disables both daily update checks and news checks completely. With it off, CueCan
                            only contacts cuecan.com if you choose Check for Updates manually.
                        </p>
                    </div>

                    <div className="border-t border-rule pt-8">
                        <h3 className="type-subhead text-ink">Hosting server logs</h3>
                        <p className="type-body mt-2 max-w-[65ch] text-ink-muted">
                            Like any website, the hosting provider running cuecan.com keeps standard short-lived HTTP
                            request logs that include IP addresses. We do not use those logs to track or identify
                            individual installations.
                        </p>
                    </div>

                    <div className="border-t border-rule pt-8">
                        <p className="type-body text-ink-muted">
                            Questions about how CueCan handles your data? Email{' '}
                            <a
                                href="mailto:hello@cuecan.com"
                                className="font-medium text-ink underline decoration-signal-bright/70 decoration-2 underline-offset-3 transition-colors duration-150 hover:text-signal"
                            >
                                hello@cuecan.com
                            </a>
                            .
                        </p>
                    </div>
                </section>
            </div>
        </article>
    );
}
