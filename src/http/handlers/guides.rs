use std::sync::Arc;

use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use prezet::Entry;
use serde::Serialize;

use crate::content::Guide;

const INDEX_DESCRIPTION: &str =
    "User guides for CueCan for Mac covering aspect-first framing, transcript editing, clip layouts, audio cleanup, and local MCP.";

/// What a list of guides shows for each one.
#[derive(Serialize)]
struct Summary<'a> {
    slug: &'a str,
    title: &'a str,
    description: &'a str,
    image: Option<String>,
    minutes: usize,
    draft: bool,
    has_video: bool,
}

impl<'a> Summary<'a> {
    fn from_entry(guide: &'a Entry<Guide>) -> Self {
        Self {
            slug: &guide.slug,
            title: &guide.front.title,
            description: &guide.front.description,
            image: guide.front.preview_image(),
            minutes: guide.minutes(),
            draft: guide.front.draft,
            has_video: guide.front.video.is_some() || !guide.front.videos.is_empty(),
        }
    }
}

pub async fn index() -> laravel::Result<Page> {
    let guides = visible().await?;
    let summaries: Vec<_> = guides.iter().map(Summary::from_entry).collect();

    head::merge(Head::new().title("Guides").description(INDEX_DESCRIPTION));

    Ok(inertia::render("guides/index", props! { guides => summaries }))
}

pub async fn show(Params(slug): Params<String>) -> laravel::Result<Page> {
    let guides = visible().await?;
    let guide = guides.iter().find(|guide| guide.slug == slug).or_abort(404)?;
    let more: Vec<_> = guides
        .iter()
        .filter(|other| other.slug != slug)
        .take(3)
        .map(Summary::from_entry)
        .collect();

    head::merge(&guide.front);

    Ok(inertia::render(
        &guide.component,
        props! {
            guide => &guide.front,
            headings => &guide.headings,
            minutes => guide.minutes(),
            more => more,
        },
    ))
}

/// The guides a visitor may see, sorted by front-matter `order` then slug.
async fn visible() -> laravel::Result<Vec<Entry<Guide>>> {
    let guides: Arc<[Entry<Guide>]> = prezet::entries().await?;
    let drafts = laravel::config().app.debug;

    let mut visible: Vec<_> = guides
        .iter()
        .filter(|guide| drafts || !guide.front.draft)
        .cloned()
        .collect();

    visible.sort_by(|a, b| {
        a.front
            .order
            .unwrap_or(u32::MAX)
            .cmp(&b.front.order.unwrap_or(u32::MAX))
            .then_with(|| a.slug.cmp(&b.slug))
    });

    Ok(visible)
}
