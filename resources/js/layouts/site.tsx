import { Link, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { BrandMark } from '@/components/brand-mark';

const GITHUB_URL = 'https://github.com/cuecan/screen-recorder';
const GITHUB_LICENSE_URL = 'https://github.com/cuecan/screen-recorder/blob/main/LICENSE';
const GITHUB_RELEASES_URL = 'https://github.com/cuecan/screen-recorder/releases';
const GITHUB_ISSUES_URL = 'https://github.com/cuecan/screen-recorder/issues/new/choose';
const GITHUB_DISCUSSIONS_URL = 'https://github.com/cuecan/screen-recorder/discussions';
const YOUTUBE_URL = 'https://www.youtube.com/@benbjurstrom';

/** The frame around every page: single-line header and structured editorial footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
    const page = usePage<{ name: string }>();
    const { name } = page.props;
    const isHome = page.component === 'home';
    const isGuides = page.component.startsWith('guides/');
    const isPrivacy = page.component === 'mac/privacy';
    const [scrolled, setScrolled] = useState(false);
    const topSentinelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const update = () => {
            const top = window.scrollY || document.documentElement.scrollTop || 0;
            setScrolled(top > 24);
        };

        update();
        window.addEventListener('scroll', update, { passive: true });

        const sentinel = topSentinelRef.current;
        let observer: IntersectionObserver | null = null;
        if (sentinel && typeof IntersectionObserver !== 'undefined') {
            observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry) {
                        setScrolled(!entry.isIntersecting);
                    }
                },
                { threshold: 0 },
            );
            observer.observe(sentinel);
        }

        return () => {
            window.removeEventListener('scroll', update);
            observer?.disconnect();
        };
    }, [page.url]);

    const transparentHeader = isHome && !scrolled;

    return (
        <div className="relative flex min-h-svh flex-col bg-paper text-ink">
            <div
                ref={topSentinelRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-6 w-px"
            />
            <header
                className={[
                    'fixed inset-x-0 top-0 z-40 text-ink transition-[background-color,border-color,backdrop-filter] duration-200 ease-out',
                    transparentHeader
                        ? 'border-b border-transparent bg-transparent'
                        : 'border-b border-rule/90 bg-paper/92 backdrop-blur-md',
                ].join(' ')}
            >
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
                    <Link
                        href="/"
                        className="inline-flex shrink-0 items-center gap-2.5 font-display text-[1.25rem] font-bold tracking-[-0.03em] transition-opacity duration-150 hover:opacity-85"
                    >
                        <BrandMark tone="light" className="size-7 shrink-0" />
                        <span>{name}</span>
                    </Link>

                    <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-8">
                        <Link
                            href="/"
                            aria-current={isHome ? 'page' : undefined}
                            className={[
                                'type-ui whitespace-nowrap font-medium transition-colors duration-150',
                                isHome ? 'text-ink' : 'text-ink-muted hover:text-ink',
                            ].join(' ')}
                        >
                            Mac app
                        </Link>
                        <Link
                            href="/guides"
                            aria-current={isGuides ? 'page' : undefined}
                            className={[
                                'type-ui whitespace-nowrap font-medium transition-colors duration-150',
                                isGuides ? 'text-signal' : 'text-ink-muted hover:text-ink',
                            ].join(' ')}
                        >
                            Guides
                        </Link>
                        <Link
                            href="/mac/privacy"
                            aria-current={isPrivacy ? 'page' : undefined}
                            className={[
                                'type-ui hidden whitespace-nowrap font-medium transition-colors duration-150 sm:inline',
                                isPrivacy ? 'text-signal' : 'text-ink-muted hover:text-ink',
                            ].join(' ')}
                        >
                            Privacy
                        </Link>
                        <a
                            href={GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="type-ui hidden whitespace-nowrap font-medium text-ink-muted transition-colors duration-150 hover:text-ink sm:inline"
                        >
                            GitHub
                        </a>
                    </nav>
                </div>
            </header>

            <main className={isHome ? 'flex-1' : 'flex-1 pt-16'}>{children}</main>

            <footer className="border-t border-rule bg-surface text-ink">
                <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
                    <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
                        <div>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2.5 font-display text-[1.25rem] font-bold tracking-[-0.03em] text-ink"
                            >
                                <BrandMark tone="light" className="size-6 shrink-0" />
                                <span>{name}</span>
                            </Link>
                            <p className="type-ui mt-3 max-w-sm text-ink-muted">
                                Native Mac screen recorder and transcript editor for Apple silicon.
                            </p>
                        </div>

                        <div>
                            <h2 className="type-ui font-display font-semibold text-ink">Site</h2>
                            <ul className="mt-3 flex flex-col gap-2">
                                <li>
                                    <Link
                                        href="/"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        CueCan for Mac
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/guides"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        Guides
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/mac/privacy"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        Privacy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/sync"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        Lip-sync calibrator
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="type-ui font-display font-semibold text-ink">GitHub and support</h2>
                            <ul className="mt-3 flex flex-col gap-2">
                                <li>
                                    <a
                                        href={GITHUB_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        GitHub (Source-available)
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={GITHUB_LICENSE_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        Source-available license
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={GITHUB_RELEASES_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        Beta releases
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={GITHUB_ISSUES_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        Report a bug
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={GITHUB_DISCUSSIONS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        Feature ideas and questions
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={YOUTUBE_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="type-ui text-ink-muted transition-colors duration-150 hover:text-ink"
                                    >
                                        YouTube channel
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="type-ui mt-12 flex flex-col justify-between gap-2 border-t border-rule pt-6 text-ink-muted sm:flex-row sm:items-center">
                        <p>CueCan for Mac by Jelled Media, LLC. Built in Swift for Apple silicon.</p>
                        <p>Source-available. No account, no cloud uploads, works offline.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
