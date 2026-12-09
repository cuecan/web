import { Link } from '@inertiajs/react';

const POLAR_PRIVACY_URL = 'https://polar.sh/legal/privacy';

/** Privacy policy for CueCan for Mac and cuecan.com (`/mac/privacy`). */
export default function MacPrivacy() {
    return (
        <article className="bg-surface">
            <header className="border-b border-rule bg-paper pt-10 pb-10 sm:pt-14 sm:pb-12">
                <div className="mx-auto max-w-3xl px-5 sm:px-8">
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

                    <h1 className="mt-6 font-display text-[clamp(2rem,4.2vw,3rem)] leading-[1.05] font-bold tracking-[-0.04em] text-ink">
                        Privacy Policy
                    </h1>
                    <p className="type-ui mt-3 text-ink-muted">Jelled Media, LLC · Updated December 8, 2026</p>
                </div>
            </header>

            <div className="mx-auto max-w-3xl space-y-10 px-5 py-12 sm:px-8 sm:py-16">
                <section aria-labelledby="app-heading" className="space-y-4">
                    <h2 id="app-heading" className="type-subhead text-ink">
                        CueCan for Mac
                    </h2>
                    <p className="type-body text-ink-muted">
                        Your recordings, audio, transcripts, and exports stay on your Mac. The app has no account,
                        analytics, or crash reporting, and only makes three kinds of network requests:
                    </p>
                    <ul className="space-y-3 border-y border-rule py-5 text-ink-muted">
                        <li className="type-body">
                            <span className="font-mono text-[0.875rem] font-semibold text-ink">
                                https://cuecan.com/mac/appcast.xml
                            </span>{' '}
                            checks for app updates via Sparkle (about once a day, with system profiling disabled).
                        </li>
                        <li className="type-body">
                            <span className="font-mono text-[0.875rem] font-semibold text-ink">
                                https://cuecan.com/mac/news.json
                            </span>{' '}
                            checks at most once a day for an optional one-line notice in the Projects sidebar. It sends
                            no cookies and includes a random per-install UUID (
                            <code className="font-mono text-[0.875rem] text-ink">X-CueCan-Install</code>). We log that
                            random ID, country, and app version (without storing your IP address) to count active
                            installs.
                        </li>
                        <li className="type-body">
                            <span className="font-mono text-[0.875rem] font-semibold text-ink">
                                https://huggingface.co
                            </span>{' '}
                            downloads the local speech models once on first use.
                        </li>
                    </ul>
                    <p className="type-body text-ink-muted">
                        Turning off <strong className="font-semibold text-ink">Check for updates and news</strong> in
                        CueCan Settings disables both cuecan.com requests. Builds compiled from source on GitHub do not
                        run automatic update or news checks.
                    </p>
                </section>

                <section aria-labelledby="purchases-heading" className="space-y-4 border-t border-rule pt-8">
                    <h2 id="purchases-heading" className="type-subhead text-ink">
                        Purchases and website
                    </h2>
                    <p className="type-body text-ink-muted">
                        Orders and tax compliance are handled by{' '}
                        <a
                            href={POLAR_PRIVACY_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-ink underline decoration-signal-bright/70 decoration-2 underline-offset-3 transition-colors duration-150 hover:text-signal"
                        >
                            Polar
                        </a>{' '}
                        as Merchant of Record. We receive your email address, name, and order status from Polar to
                        deliver licenses, handle refunds, and answer support emails.
                    </p>
                    <p className="type-body text-ink-muted">
                        Like most websites, our hosting provider keeps standard short-lived HTTP request logs that may
                        include IP addresses for reliability and abuse prevention.
                    </p>
                </section>

                <section aria-labelledby="contact-heading" className="space-y-2 border-t border-rule pt-8">
                    <h2 id="contact-heading" className="type-subhead text-ink">
                        Contact
                    </h2>
                    <p className="type-body text-ink-muted">
                        Questions, refund requests, or data deletion requests:{' '}
                        <a
                            href="mailto:hello@cuecan.com"
                            className="font-medium text-ink underline decoration-signal-bright/70 decoration-2 underline-offset-3 transition-colors duration-150 hover:text-signal"
                        >
                            hello@cuecan.com
                        </a>
                        .
                    </p>
                </section>
            </div>
        </article>
    );
}
