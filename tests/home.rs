use laravel::testing::prelude::*;

#[laravel::test]
async fn the_home_page_renders(app: Application) {
    let response = app.get("/").await;

    response
        .assert_ok()
        .assert_inertia()
        .component("home")
        .equals("name", "CueCan");

    response
        .assert_head()
        .title("CueCan for Mac — Screen recording that frames itself")
        .meta("og:site_name", "CueCan")
        .meta("og:locale", "en_US")
        .meta("twitter:card", "summary_large_image")
        .schema("Organization")
        .schema("WebSite")
        .schema("SoftwareApplication");
}
