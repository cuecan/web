import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { CollapsedTableOfContents, DownloadBanner, GuideCard, TableOfContents } from '@/components/guide-ui';
import { ReaderBird } from '@/components/illustrations';
import { VideoEmbed } from '@/components/video-embed';
import type { Guide, GuideSummary, Heading } from '@/types';

type Props = {
    guide: Guide;
    headings: Heading[];
    minutes: number;
    more?: GuideSummary[];
};

/** The frame around a CueCan for Mac user guide: paper masthead with ReaderBird + daylight reading sheet. */
export default function GuideLayout({ children }: { children: ReactNode }) {
    const { guide, headings, minutes, more = [] } = usePage<Props>().props;
    const hasPrimaryVideo = Boolean(guide.video && (guide.video.youtube || guide.video.src));

    return (
        <div className="bg-surface">
            <article>
                <header className="border-b border-rule bg-paper pt-10 sm:pt-14">
                    <div className="mx-auto max-w-6xl px-5 sm:px-8">
                        <Link
                            href="/guides"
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
                            <span>Guides</span>
                        </Link>

                        <div className="mt-6 grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
                            <div className="max-w-3xl pb-10 sm:pb-12">
                                <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.038em] text-balance text-ink">
                                    {guide.title}
                                </h1>
                                <p className="type-body mt-4 max-w-[60ch] text-pretty text-ink-muted">
                                    {guide.description}
                                </p>
                                <p className="type-ui tabular mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-muted">
                                    <span>{minutes} min read</span>
                                    {guide.draft && <span className="font-medium text-signal">Draft preview</span>}
                                </p>
                            </div>

                            <div className="-mb-[4px] hidden justify-end lg:flex">
                                <ReaderBird className="w-[180px]" />
                            </div>
                        </div>
                    </div>
                </header>

                {hasPrimaryVideo && guide.video && (
                    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 md:pt-12">
                        <VideoEmbed
                            youtube={guide.video.youtube}
                            src={guide.video.src}
                            title={guide.video.title || guide.title}
                            thumbnail={guide.video.thumbnail}
                            caption={guide.video.caption}
                        />
                    </div>
                )}

                <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-16">
                    <div className="max-w-[700px] min-w-0">
                        <CollapsedTableOfContents headings={headings} className="mb-10 lg:hidden" />
                        <div className="guide-prose">{children}</div>
                    </div>

                    <aside className="hidden lg:block">
                        <div className="sticky top-24">
                            <TableOfContents headings={headings} />
                        </div>
                    </aside>
                </div>
            </article>

            {more.length > 0 && (
                <section aria-labelledby="more-guides-heading" className="border-t border-rule bg-paper py-14">
                    <div className="mx-auto max-w-6xl px-5 sm:px-8">
                        <h2 id="more-guides-heading" className="type-section text-ink">
                            More guides
                        </h2>
                        <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                            {more.map((other, idx) => (
                                <GuideCard key={other.slug} guide={other} index={idx + 1} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="border-t border-rule bg-surface py-14 md:py-16">
                <div className="mx-auto max-w-6xl px-5 sm:px-8">
                    <DownloadBanner />
                </div>
            </section>
        </div>
    );
}
