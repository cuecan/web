use laravel::prelude::*;

use crate::http::handlers::{guides, home, mac_privacy, robots, sitemap, sync};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/sync", sync::show);
    route.get("/mac/privacy", mac_privacy::show);

    route.get("/guides", guides::index);
    route.get("/guides/{*slug}", guides::show);

    route.get("/robots.txt", robots::show);
    route.get("/sitemap.xml", sitemap::show);

    route.permanent_redirect("/privacy", "/mac/privacy");
    route.permanent_redirect("/mcp", "/guides/editing-with-claude-code");

    route.fallback(async || laravel::abort(404));
}
