/** Metadata for a YouTube or self-hosted video embedded in a guide: `app::content::GuideVideo`. */
export type GuideVideo = {
    youtube?: string | null;
    src?: string | null;
    title?: string | null;
    description?: string | null;
    thumbnail?: string | null;
    upload_date?: string | null;
    duration?: string | null;
    caption?: string | null;
};

/** A guide's front matter: `app::content::Guide`. */
export type Guide = {
    title: string;
    description: string;
    image?: string | null;
    order?: number | null;
    draft: boolean;
    video?: GuideVideo | null;
    videos?: GuideVideo[];
};

/** A heading in a guide's body: `prezet::Heading`. */
export type Heading = {
    depth: number;
    text: string;
    id: string;
};

/** A guide in a list: `Summary` in `app::http::handlers::guides`. */
export type GuideSummary = {
    slug: string;
    title: string;
    description: string;
    image?: string | null;
    minutes: number;
    draft: boolean;
    has_video: boolean;
};
