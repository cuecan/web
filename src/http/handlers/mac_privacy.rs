use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

const DESCRIPTION: &str = "What CueCan for Mac stores on your Mac, why it asks for macOS permissions, and the exact three network requests it can make.";

pub async fn show() -> Page {
    head::merge(
        Head::new()
            .title("What CueCan for Mac sends")
            .description(DESCRIPTION),
    );

    inertia::render("mac/privacy", props! {})
}
