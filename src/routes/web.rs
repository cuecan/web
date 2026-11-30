use laravel::prelude::*;

use crate::http::handlers::{home, mac_privacy, sync};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/sync", sync::show);
    route.get("/mac/privacy", mac_privacy::show);

    route.fallback(async || laravel::abort(404));
}
