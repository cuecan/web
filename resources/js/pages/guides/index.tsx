import { Link } from '@inertiajs/react';

import { DownloadBanner, GuideCard } from '@/components/guide-ui';
import { ReaderBird } from '@/components/illustrations';
import type { GuideSummary } from '@/types';

/** CueCan for Mac user guides index: hero header + featured guide + visual card grid. */
export default function Index({ guides }: { guides: GuideSummary[] }) {
    const [featured, ...rest] = guides;

    return (
        <>
            <section
                aria-labelledby="guides-heading"
                className="relative overflow-hidden border-b border-rule bg-surface"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(560px_320px_at_22%_35%,rgb(22_36_86/0.06),transparent_70%),radial-gradient(420px_260px_at_78%_58%,rgb(231_117_57/0.09),transparent_70%)]"
                />
                <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                    <div>
                        <h1
                            id="guides-heading"
                            className="font-display text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.02] font-bold tracking-[-0.04em] text-balance text-ink"
                        >
                            CueCan for Mac guides
                        </h1>
                        <p className="type-body mt-4 max-w-[54ch] text-pretty text-ink-muted">
                            Short walkthroughs showcasing how CueCan handles aspect-first recording, transcript editing,
                            clip layouts, sound cleanup, and local MCP edits with Claude Code.
                        </p>
                    </div>

                    <div className="flex justify-center lg:justify-end">
                        <ReaderBird className="w-[210px] sm:w-[240px]" />
                    </div>
                </div>
            </section>

            {guides.length === 0 ? (
                <section className="bg-paper py-20">
                    <div className="mx-auto max-w-xl px-5 text-center sm:px-8">
                        <h2 className="type-section text-ink">No guides published yet.</h2>
                        <p className="type-body mt-3 text-ink-muted">
                            [Placeholder: CueCan for Mac walkthroughs will appear here once published.]
                        </p>
                        <div className="mt-6">
                            <Link
                                href="/"
                                className="type-body inline-flex h-12 items-center rounded-xl bg-ink px-6 font-display font-semibold text-surface transition-colors duration-150 hover:bg-stage-surface"
                            >
                                See CueCan for Mac
                            </Link>
                        </div>
                    </div>
                </section>
            ) : (
                <section aria-label="All guides" className="bg-paper py-14 md:py-20">
                    <div className="mx-auto max-w-6xl px-5 sm:px-8">
                        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                            {featured && (
                                <div className="md:col-span-2 lg:col-span-3">
                                    <GuideCard guide={featured} index={0} featured />
                                </div>
                            )}

                            {rest.map((guide, offset) => (
                                <GuideCard key={guide.slug} guide={guide} index={offset + 1} />
                            ))}
                        </div>

                        <div className="mt-16 md:mt-20">
                            <DownloadBanner />
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}
