import { Link } from '@inertiajs/react';
import { Children, isValidElement, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

import { BrandMark } from '@/components/brand-mark';
import type { GuideSummary, Heading } from '@/types';

const DOWNLOAD_URL = 'https://github.com/cuecan/screen-recorder/releases/latest/download/CueCan.dmg';

const PLATE_ACCENTS = ['#E77539', '#3B82F6', '#162456'] as const;

/** A subtle dashed pill shown only on unpublished drafts in debug mode. */
export function DraftBadge() {
    return (
        <span className="inline-flex h-5 items-center rounded-full border border-dashed border-signal/60 bg-signal/10 px-2 font-mono text-[11px] font-medium text-signal">
            Draft
        </span>
    );
}

/** 16:9 card art: explicit cover image / video thumbnail, or a hatched CueCan plate fallback. */
function CardArt({ guide, index }: { guide: GuideSummary; index: number }) {
    const accent = PLATE_ACCENTS[index % PLATE_ACCENTS.length];

    return (
        <div className="relative aspect-video overflow-hidden rounded-xl border border-rule bg-surface">
            {guide.image ? (
                <img
                    src={guide.image}
                    alt=""
                    decoding="async"
                    className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
            ) : (
                <div
                    className="flex size-full items-center justify-center p-6"
                    style={{
                        backgroundColor: `color-mix(in srgb, ${accent} 7%, white)`,
                        backgroundImage: `repeating-linear-gradient(135deg, color-mix(in srgb, ${accent} 12%, transparent) 0 1px, transparent 1px 14px)`,
                    }}
                >
                    <BrandMark tone="light" className="size-12 opacity-90" />
                </div>
            )}

            {guide.has_video && (
                <span className="type-ui absolute bottom-2.5 left-2.5 inline-flex h-7 items-center gap-1.5 rounded-full bg-stage/85 pr-3 pl-2 font-medium text-stage-ink backdrop-blur-sm">
                    <BrandMark tone="dark" className="size-3.5" />
                    <span>Video</span>
                </span>
            )}
        </div>
    );
}

/** A visual guide card used on the Guides index and the "More guides" strip. */
export function GuideCard({
    guide,
    index = 0,
    featured = false,
}: {
    guide: GuideSummary;
    index?: number;
    featured?: boolean;
}) {
    return (
        <Link
            href={`/guides/${guide.slug}`}
            className={[
                'group flex flex-col gap-4',
                featured && 'lg:grid lg:grid-cols-[minmax(0,1.28fr)_minmax(0,1fr)] lg:items-center lg:gap-10',
            ]
                .filter(Boolean)
                .join(' ')}
        >
            <CardArt guide={guide} index={index} />

            <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                    <span className="type-ui tabular font-medium text-signal">
                        {guide.has_video ? `Video · ${guide.minutes} min read` : `${guide.minutes} min read`}
                    </span>
                    {guide.draft && <DraftBadge />}
                </div>

                <h2
                    className={[
                        'mt-2 font-display leading-[1.15] font-bold tracking-[-0.025em] text-balance text-ink transition-colors duration-150 group-hover:text-signal',
                        featured ? 'type-section' : 'type-subhead text-[1.25rem]',
                    ].join(' ')}
                >
                    {guide.title}
                </h2>

                <p className="type-body mt-2.5 line-clamp-3 text-ink-muted">{guide.description}</p>

                <span className="type-ui mt-4 inline-flex items-center gap-1.5 font-display font-semibold text-ink transition-colors duration-150 group-hover:text-signal">
                    <span>Read guide</span>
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
                        className="transition-transform duration-180 ease-out group-hover:translate-x-0.5"
                    >
                        <path d="M5 12h14" />
                        <path d="m13 5 7 7-7 7" />
                    </svg>
                </span>
            </div>
        </Link>
    );
}

/** Sticky desktop Table of Contents with active section indicator. */
export function TableOfContents({ headings }: { headings: Heading[] }) {
    const [active, setActive] = useState<string>(headings[0]?.id ?? '');

    useEffect(() => {
        if (headings.length === 0) {
            return;
        }

        const elements = headings
            .map((heading) => document.getElementById(heading.id))
            .filter((el): el is HTMLElement => el !== null);

        if (elements.length === 0) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting && entry.target.id) {
                        setActive(entry.target.id);
                    }
                }
            },
            { rootMargin: '-88px 0px -70% 0px' },
        );

        for (const el of elements) {
            observer.observe(el);
        }

        return () => observer.disconnect();
    }, [headings]);

    if (headings.length === 0) {
        return null;
    }

    return (
        <nav aria-label="On this page">
            <p className="type-ui flex items-center gap-2 font-display font-semibold text-ink">
                <BrandMark tone="light" className="size-4 shrink-0" />
                <span>On this page</span>
            </p>
            <ol className="mt-4 flex flex-col gap-2.5 border-l border-rule">
                {headings.map((heading) => {
                    const isActive = active === heading.id;
                    return (
                        <li key={heading.id}>
                            <a
                                href={`#${heading.id}`}
                                aria-current={isActive ? 'location' : undefined}
                                className={[
                                    'type-ui -ml-px block border-l-2 leading-snug transition-[border-color,color] duration-150',
                                    heading.depth >= 3 ? 'pl-7' : 'pl-4',
                                    isActive
                                        ? 'border-signal-bright font-medium text-ink'
                                        : 'border-transparent text-ink-muted hover:text-ink',
                                ].join(' ')}
                            >
                                {heading.text}
                            </a>
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}

/** Compact mobile Table of Contents disclosure above the guide body. */
export function CollapsedTableOfContents({ headings, className }: { headings: Heading[]; className?: string }) {
    const [open, setOpen] = useState(false);

    if (headings.length === 0) {
        return null;
    }

    return (
        <div className={['rounded-xl border border-rule bg-paper/70', className].filter(Boolean).join(' ')}>
            <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpen((current) => !current)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left"
            >
                <span className="type-ui flex items-center gap-2 font-display font-semibold text-ink">
                    <BrandMark tone="light" className="size-4 shrink-0" />
                    <span>On this page</span>
                </span>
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
                    className={['text-ink-muted transition-transform duration-180 ease-out', open && 'rotate-180']
                        .filter(Boolean)
                        .join(' ')}
                >
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </button>
            {open && (
                <nav aria-label="On this page" className="border-t border-rule px-3 py-2">
                    <ol className="flex flex-col gap-1">
                        {headings.map((heading) => (
                            <li key={heading.id}>
                                <a
                                    href={`#${heading.id}`}
                                    onClick={() => setOpen(false)}
                                    className={[
                                        'type-ui block rounded-lg py-2 pr-2 text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink',
                                        heading.depth >= 3 ? 'pl-6' : 'pl-2',
                                    ].join(' ')}
                                >
                                    {heading.text}
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>
            )}
        </div>
    );
}

/** Closing CueCan for Mac beta download banner used on Guides pages. */
export function DownloadBanner() {
    return (
        <div className="relative overflow-hidden rounded-[20px] bg-stage px-7 py-10 text-stage-ink md:flex md:items-center md:justify-between md:gap-8 md:px-12">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 -right-24 size-80 rounded-full bg-[radial-gradient(circle,rgb(231_117_57/0.28),transparent_68%)]"
            />
            <div className="relative max-w-xl">
                <h2 className="type-section text-balance text-stage-ink">Try CueCan for Mac during the free beta.</h2>
                <p className="type-body mt-3 text-stage-muted">
                    Source-available screen recording and transcript editing for Apple silicon. Free during the 30-day
                    beta for individuals and teams, with no account or cloud uploads.
                </p>
            </div>
            <div className="relative mt-6 shrink-0 md:mt-0">
                <a
                    href={DOWNLOAD_URL}
                    className="type-body inline-flex h-12 items-center gap-2.5 rounded-xl bg-surface px-5 font-display font-semibold text-ink transition-[background-color,transform] duration-180 ease-out hover:bg-paper active:translate-y-px"
                >
                    <span>Download free beta</span>
                </a>
            </div>
        </div>
    );
}

const CALLOUT_STYLES = {
    tip: {
        label: 'Tip',
        border: 'border-emerald-200 bg-emerald-50/70',
        titleColor: 'text-emerald-950',
    },
    note: {
        label: 'Note',
        border: 'border-rule bg-paper',
        titleColor: 'text-ink',
    },
    warning: {
        label: 'Heads up',
        border: 'border-amber-200 bg-amber-50/80',
        titleColor: 'text-amber-950',
    },
} as const;

/** Boxed aside for MDX guides: `<Callout type="tip" title="...">...</Callout>`. */
export function Callout({
    type = 'note',
    title,
    children,
}: {
    type?: keyof typeof CALLOUT_STYLES;
    title?: string;
    children: ReactNode;
}) {
    const tone = CALLOUT_STYLES[type];

    return (
        <aside className={`my-8 rounded-xl border px-5 py-4 ${tone.border}`}>
            <p className={`type-subhead m-0 ${tone.titleColor}`}>{title ?? tone.label}</p>
            <div className="type-body mt-1.5 text-ink-muted [&>p]:m-0 [&>p+p]:mt-3">{children}</div>
        </aside>
    );
}

/** Numbered vertical steps for MDX walkthroughs: `<Steps><Step title="...">...</Step></Steps>`. */
export function Steps({ children }: { children: ReactNode }) {
    const steps = Children.toArray(children).filter(isValidElement);

    return (
        <ol className="my-10 ml-4 flex list-none flex-col gap-8 border-l border-dashed border-rule pl-8">
            {steps.map((step, index) => (
                <li key={index} className="relative m-0 pl-0">
                    <span className="tabular absolute top-0 -left-[49px] flex size-[34px] items-center justify-center rounded-full border border-ink bg-surface font-mono text-[13px] font-medium text-ink">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    {step}
                </li>
            ))}
        </ol>
    );
}

export function Step({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="[&>p:first-of-type]:mt-2">
            <p className="type-subhead m-0 text-ink">{title}</p>
            <div className="type-body mt-1.5 text-ink-muted [&>p]:m-0 [&>p+p]:mt-3">{children}</div>
        </div>
    );
}

/** Example prompt bubble for agent walkthroughs: `<Prompt agent="Claude Code">...</Prompt>`. */
export function Prompt({ agent = 'Claude Code', children }: { agent?: string; children: ReactNode }) {
    return (
        <figure className="my-8 flex flex-col items-end gap-2">
            <figcaption className="type-ui text-ink-muted">Prompt for {agent}</figcaption>
            <blockquote className="type-body m-0 max-w-[92%] rounded-[18px_18px_4px_18px] border-0 bg-stage px-5 py-3.5 text-stage-ink [&>p]:m-0 [&>p+p]:mt-3">
                {children}
            </blockquote>
        </figure>
    );
}

/** Copyable terminal command block that wraps cleanly without horizontal overflow. */
export function CommandBlock({ command, label = 'Terminal' }: { command: string; label?: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        if (typeof navigator === 'undefined' || !navigator.clipboard) {
            return;
        }
        void navigator.clipboard.writeText(command).then(() => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        });
    };

    return (
        <div className="my-7 overflow-hidden rounded-xl border border-stage-rule bg-stage text-stage-ink">
            <div className="flex items-center justify-between gap-4 border-b border-stage-rule px-4 py-2.5">
                <span className="type-ui text-stage-muted">{label}</span>
                <button
                    type="button"
                    onClick={handleCopy}
                    className="type-ui cursor-pointer font-medium text-signal-bright transition-colors duration-150 hover:text-stage-ink"
                >
                    {copied ? 'Copied' : 'Copy command'}
                </button>
            </div>
            <pre
                data-command-block=""
                className="m-0 overflow-x-auto border-0 bg-transparent px-4 py-3.5 font-mono text-[0.875rem] leading-relaxed break-words whitespace-pre-wrap text-stage-ink"
            >
                <code className="border-0 bg-transparent p-0 text-inherit">{command}</code>
            </pre>
        </div>
    );
}

/** Inline keyboard shortcut keycap: `<Kbd>⌘K</Kbd>`. */
export function Kbd({ children }: { children: ReactNode }) {
    return (
        <kbd className="rounded-md border border-b-[3px] border-rule bg-surface px-1.5 py-0.5 font-mono text-[0.82em] text-ink">
            {children}
        </kbd>
    );
}
