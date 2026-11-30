use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

const DESCRIPTION: &str = "Flashes and beeps at the same instant, so CueCan for Mac can measure how far your camera runs behind your mic and line them up.";

pub async fn show() -> Page {
    head::merge(Head::new().title("Calibrate lip sync").description(DESCRIPTION));

    inertia::render("sync", props! {})
}
