use laravel::head::schema::Breadcrumbs;
use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::url;

const DESCRIPTION: &str = "What CueCan for Mac stores on your Mac, why it asks for macOS permissions, and the exact three network requests it can make.";

pub async fn show() -> Page {
    let page_url = url::to("/mac/privacy");

    head::merge(
        Head::new()
            .title("What CueCan for Mac sends")
            .description(DESCRIPTION)
            .meta("og:url", &page_url)
            .schema(
                Breadcrumbs::new()
                    .item("CueCan", url::to("/"))
                    .item("Privacy", &page_url),
            ),
    );

    inertia::render("mac/privacy", props! {})
}
