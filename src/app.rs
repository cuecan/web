use laravel::foundation::ApplicationBuilder;
use laravel::head::{Head, ImageType, OgImage, OgType, TwitterCard};
use laravel::{Application, inertia, model};

use crate::content::Guide;
use crate::http::middleware::{HandleInertiaRequests, example_middleware};
use crate::models::User;
use crate::routes;

laravel::db::migrations!(fn migrations = "database/migrations");

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_providers(|providers| {
            providers.add(prezet::Prezet::new().collection::<Guide>("guides"));
        })
        .with_head(|head, _| {
            head.defaults(
                Head::new()
                    .title("CueCan")
                    .title_template("%s · CueCan")
                    .canonical()
                    .og_type(OgType::Website)
                    .og_site_name("CueCan")
                    .og_locale("en_US")
                    .og_image(
                        OgImage::new("/og-cuecan-mac-code.png")
                            .alt("CueCan for Mac: aspect-first screen recorder and transcript editor")
                            .size(1200, 630)
                            .mime(ImageType::Png),
                    )
                    .twitter_card(TwitterCard::SummaryLargeImage)
                    .theme_color("#f5f1e8"),
            )
            .errors(Head::new().hidden_from_robots());
        })
        .with_migrations(migrations())
        .with_schema(laravel::db::schema!("database/schema"))
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        .with_routing(|routing, _| {
            routing
                .web(routes::web::routes)
                .api(routes::api::routes)
                .channels(routes::channels::routes)
                .health("/up");
        })
        .with_middleware(|middleware, _| {
            middleware.web(|web| {
                web.append(inertia::middleware(HandleInertiaRequests))
                    .append(example_middleware);
            });
        })
}

pub fn create() -> Application {
    configure().create()
}
