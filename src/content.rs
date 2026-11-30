//! The front matter of the site's MDX pages, which Prezet reads from `resources/js/pages`.

use laravel::head::schema::Schema;
use laravel::head::{Head, OgImage, OgType};
use serde::{Deserialize, Serialize};

/// A CueCan for Mac user guide, in `resources/js/pages/guides`.
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct Guide {
    pub title: String,
    pub description: String,
    /// Optional cover image for cards and social link previews (falls back to video thumbnail).
    #[serde(default)]
    pub image: Option<String>,
    /// Optional sort position on the guides index (lower comes first).
    #[serde(default)]
    pub order: Option<u32>,
    /// A draft is shown in debug mode only.
    #[serde(default)]
    pub draft: bool,
    /// Optional companion video displayed at the top of the guide and emitted as VideoObject JSON-LD.
    #[serde(default)]
    pub video: Option<GuideVideo>,
    /// Additional videos embedded in the guide body that should also emit VideoObject JSON-LD.
    #[serde(default)]
    pub videos: Vec<GuideVideo>,
}

impl Guide {
    /// Best preview image for cards and Open Graph tags: explicit cover image or primary video thumbnail.
    pub fn preview_image(&self) -> Option<String> {
        non_empty(self.image.as_deref())
            .map(str::to_owned)
            .or_else(|| self.video.as_ref().and_then(GuideVideo::thumbnail_url))
    }
}

/// Metadata for a YouTube or self-hosted video embedded in a guide.
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct GuideVideo {
    /// YouTube video ID or watch/share URL.
    #[serde(default)]
    pub youtube: Option<String>,
    /// Direct URL to a self-hosted video file (MP4 or WebM).
    #[serde(default)]
    pub src: Option<String>,
    /// Video title; falls back to the guide's title when omitted.
    #[serde(default)]
    pub title: Option<String>,
    /// Video description; falls back to the guide's description when omitted.
    #[serde(default)]
    pub description: Option<String>,
    /// Poster/thumbnail URL; derived automatically for YouTube videos when omitted.
    #[serde(default)]
    pub thumbnail: Option<String>,
    /// ISO 8601 publication date (for example, `2026-11-28` or `2026-11-28T16:00:00Z`).
    #[serde(default)]
    pub upload_date: Option<String>,
    /// ISO 8601 duration (for example, `PT2M15S`).
    #[serde(default)]
    pub duration: Option<String>,
    /// Optional caption shown beneath the video player.
    #[serde(default)]
    pub caption: Option<String>,
}

impl GuideVideo {
    /// Extracts the 11-character YouTube video ID from an ID or URL, if present.
    pub fn youtube_id(&self) -> Option<&str> {
        let raw = self.youtube.as_deref()?.trim();
        if raw.is_empty() {
            return None;
        }

        if let Some(rest) = raw.split("youtu.be/").nth(1) {
            return rest.split(['?', '&', '/']).next().filter(|id| !id.is_empty());
        }

        if let Some(rest) = raw.split("v=").nth(1) {
            return rest.split(['&', '#']).next().filter(|id| !id.is_empty());
        }

        if let Some(rest) = raw.split("/embed/").nth(1) {
            return rest.split(['?', '&', '/']).next().filter(|id| !id.is_empty());
        }

        Some(raw)
    }

    /// Explicit poster thumbnail or YouTube's standard thumbnail URL.
    pub fn thumbnail_url(&self) -> Option<String> {
        non_empty(self.thumbnail.as_deref())
            .map(str::to_owned)
            .or_else(|| {
                self.youtube_id()
                    .map(|id| format!("https://i.ytimg.com/vi/{id}/hqdefault.jpg"))
            })
    }

    /// Builds a schema.org `VideoObject` JSON-LD value when a playable source exists.
    pub fn to_schema(&self, guide: &Guide) -> Option<VideoObject> {
        let yt = self.youtube_id();
        let src = self.src.as_deref().map(str::trim).filter(|s| !s.is_empty());

        if yt.is_none() && src.is_none() {
            return None;
        }

        let name = non_empty(self.title.as_deref()).unwrap_or(&guide.title).to_owned();
        let description = non_empty(self.description.as_deref())
            .unwrap_or(&guide.description)
            .to_owned();

        let thumbnail_url = self.thumbnail_url();
        let embed_url = yt.map(|id| format!("https://www.youtube-nocookie.com/embed/{id}"));
        let content_url = src
            .map(str::to_owned)
            .or_else(|| yt.map(|id| format!("https://www.youtube.com/watch?v={id}")));

        Some(VideoObject {
            name,
            description,
            thumbnail_url,
            upload_date: non_empty(self.upload_date.as_deref()).map(str::to_owned),
            duration: non_empty(self.duration.as_deref()).map(str::to_owned),
            embed_url,
            content_url,
        })
    }
}

/// Schema.org `VideoObject` structured data emitted in `<script type="application/ld+json">`.
#[derive(Clone, Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct VideoObject {
    pub name: String,
    pub description: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub thumbnail_url: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub upload_date: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub duration: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub embed_url: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub content_url: Option<String>,
}

impl Schema for VideoObject {
    fn schema_type(&self) -> &str {
        "VideoObject"
    }
}

impl From<&Guide> for Head {
    fn from(guide: &Guide) -> Self {
        let mut head = Head::new()
            .title(&guide.title)
            .description(&guide.description)
            .og_type(OgType::Article);

        if let Some(image) = guide.preview_image() {
            head = head.og_image(OgImage::new(image).alt(&guide.title));
        }

        for video in guide.video.iter().chain(guide.videos.iter()) {
            if let Some(schema) = video.to_schema(guide) {
                head = head.schema(schema);
            }
        }

        head
    }
}

fn non_empty(value: Option<&str>) -> Option<&str> {
    value.map(str::trim).filter(|s| !s.is_empty())
}
