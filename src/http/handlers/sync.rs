use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::url;

const DESCRIPTION: &str = "Flashes and beeps at the same instant, so CueCan for Mac can measure how far your camera runs behind your mic and line them up.";

pub async fn show() -> Page {
    head::merge(
        Head::new()
            .title("Calibrate lip sync")
            .description(DESCRIPTION)
            .meta("og:url", url::to("/sync")),
    );

    inertia::render("sync", props! {})
}
