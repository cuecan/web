use laravel::head::schema::{Organization, Thing, WebSite};
use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::url;

const TITLE: &str = "CueCan for Mac — Screen recording that frames itself";
const DESCRIPTION: &str = "Native Mac screen recorder and transcript editor for Apple silicon. Capture 16:9, 9:16, or both in one take, clean up your voice locally, and edit by transcript.";

pub async fn show() -> Page {
    let home_url = url::to("/");
    let logo_url = url::to("/icon-512.png");
    let image_url = url::to("/og-cuecan-mac-code.png");

    let organization = Organization::new().name("CueCan").url(&home_url).logo(&logo_url);

    let website = WebSite::new().name("CueCan").url(&home_url);

    let app = Thing::new("SoftwareApplication")
        .set("name", "CueCan for Mac")
        .set("url", &home_url)
        .set("description", DESCRIPTION)
        .set("applicationCategory", "MultimediaApplication")
        .set("operatingSystem", "macOS 26+")
        .set("image", &image_url)
        .set("publisher", organization.clone());

    head::merge(
        Head::new()
            .exact_title(TITLE)
            .description(DESCRIPTION)
            .meta("og:url", &home_url)
            .schema(organization)
            .schema(website)
            .schema(app),
    );

    inertia::render("home", props! {})
}
