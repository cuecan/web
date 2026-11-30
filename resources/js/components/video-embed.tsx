import { useState } from 'react';

import { BrandMark } from '@/components/brand-mark';

/** Extracts a YouTube video ID from a raw ID or full YouTube URL. */
function parseYouTubeId(raw?: string | null): string | null {
    const trimmed = raw?.trim();
    if (!trimmed) {
        return null;
    }

    if (trimmed.includes('youtu.be/')) {
        return trimmed.split('youtu.be/')[1]?.split(/[?&/]/)[0] || null;
    }

    if (trimmed.includes('v=')) {
        return trimmed.split('v=')[1]?.split(/[&#]/)[0] || null;
    }

    if (trimmed.includes('/embed/')) {
        return trimmed.split('/embed/')[1]?.split(/[?&/]/)[0] || null;
    }

    return trimmed;
}

export type VideoEmbedProps = {
    /** YouTube video ID or URL (loads via youtube-nocookie.com only on play). */
    youtube?: string | null;
    /** Direct URL to an MP4 or WebM clip. */
    src?: string | null;
    /** Accessible video title. */
    title: string;
    /** Optional poster image URL (falls back to YouTube thumbnail for YouTube videos). */
    thumbnail?: string | null;
    /** Optional start offset in seconds (YouTube only). */
    start?: number;
    /** Optional caption displayed beneath the frame. */
    caption?: string | null;
    /** Visible placeholder note when no video is recorded yet. */
    placeholder?: string;
};

/**
 * Rounded 16:9 video frame for CueCan user guides. Supports privacy-enhanced
 * click-to-play YouTube embeds, native MP4/WebM playback, or a clean placeholder
 * frame before a clip is recorded.
 */
export function VideoEmbed({ youtube, src, title, thumbnail, start, caption, placeholder }: VideoEmbedProps) {
    const [playing, setPlaying] = useState(false);
    const youtubeId = parseYouTubeId(youtube);
    const directSrc = src?.trim() || null;

    if (youtubeId) {
        const query = new URLSearchParams({ autoplay: '1', rel: '0' });
        if (start && start > 0) {
            query.set('start', String(start));
        }

        const poster = thumbnail?.trim() || `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

        return (
            <figure className="my-8">
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-rule bg-stage shadow-[0_24px_48px_-24px_rgb(14_23_46/0.4)]">
                    {playing ? (
                        <iframe
                            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?${query.toString()}`}
                            title={title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="absolute inset-0 size-full border-0"
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => setPlaying(true)}
                            aria-label={`Play video: ${title}`}
                            className="group absolute inset-0 size-full cursor-pointer text-left"
                        >
                            <img
                                src={poster}
                                alt=""
                                decoding="async"
                                className="size-full object-cover opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                            />
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgb(11_18_38/0.62))]"
                            />
                            <span
                                aria-hidden="true"
                                className="absolute top-1/2 left-1/2 flex size-[84px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-surface shadow-xl transition-transform duration-200 ease-out group-hover:scale-105"
                            >
                                <BrandMark tone="light" className="ml-1.5 size-10" />
                            </span>
                            <span className="type-ui absolute right-5 bottom-4 left-5 flex items-center justify-between gap-4 font-medium text-stage-ink">
                                <span className="truncate">{title}</span>
                                <span className="shrink-0 text-signal-bright">Watch video</span>
                            </span>
                        </button>
                    )}
                </div>
                {caption && <figcaption className="type-ui mt-3 text-center text-ink-muted">{caption}</figcaption>}
            </figure>
        );
    }

    if (directSrc) {
        return (
            <figure className="my-8">
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-rule bg-stage shadow-[0_24px_48px_-24px_rgb(14_23_46/0.35)]">
                    <video
                        src={directSrc}
                        poster={thumbnail?.trim() || undefined}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label={title}
                        className="size-full object-contain"
                    />
                </div>
                {caption && <figcaption className="type-ui mt-3 text-center text-ink-muted">{caption}</figcaption>}
            </figure>
        );
    }

    return (
        <figure className="my-8">
            <div className="stage-grid relative flex aspect-video flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-stage-rule bg-stage px-6 text-center text-stage-ink shadow-[0_24px_48px_-24px_rgb(14_23_46/0.35)]">
                <span
                    aria-hidden="true"
                    className="flex size-[72px] items-center justify-center rounded-full bg-surface shadow-lg"
                >
                    <BrandMark tone="light" className="ml-1 size-8" />
                </span>
                <div className="max-w-md space-y-1.5">
                    <p className="type-subhead text-stage-ink">{title}</p>
                    <p className="type-ui text-stage-muted">
                        {placeholder ?? '[Placeholder: add a YouTube ID or MP4 video in front matter]'}
                    </p>
                </div>
            </div>
            {caption && <figcaption className="type-ui mt-3 text-center text-ink-muted">{caption}</figcaption>}
        </figure>
    );
}
