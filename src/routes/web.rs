use laravel::prelude::*;

use crate::http::handlers::{guides, home, mac_privacy, sync};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/sync", sync::show);
    route.get("/mac/privacy", mac_privacy::show);

    route.get("/guides", guides::index);
    route.get("/guides/{*slug}", guides::show);

    route.fallback(async || laravel::abort(404));
}
