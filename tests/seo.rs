use app::content::Guide;
use laravel::testing::prelude::*;

#[laravel::test]
async fn robots_txt_points_to_sitemap(app: Application) {
    let response = app.get("/robots.txt").await;

    response
        .assert_ok()
        .assert_header("content-type", "text/plain; charset=utf-8")
        .assert_see("User-agent: *")
        .assert_see("Allow: /")
        .assert_see("Sitemap:")
        .assert_see("/sitemap.xml");
}

#[laravel::test]
async fn sitemap_xml_lists_pages_and_published_guides(app: Application) {
    let guides = prezet::entries::<Guide>().await.unwrap();
    let response = app.get("/sitemap.xml").await;

    response
        .assert_ok()
        .assert_header("content-type", "application/xml; charset=utf-8")
        .assert_see("<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">")
        .assert_see("/guides</loc>")
        .assert_see("/mac/privacy</loc>")
        .assert_see("/sync</loc>");

    for guide in guides.iter().filter(|guide| !guide.front.draft) {
        response.assert_see(&format!("/guides/{}</loc>", guide.slug));
    }
}

#[laravel::test]
async fn legacy_routes_permanently_redirect(app: Application) {
    app.get("/privacy")
        .await
        .assert_status(301)
        .assert_header("location", "/mac/privacy");

    app.get("/mcp")
        .await
        .assert_status(301)
        .assert_header("location", "/guides/editing-with-claude-code");
}

#[laravel::test]
async fn not_found_pages_are_hidden_from_robots(app: Application) {
    let response = app.get("/does-not-exist").await;

    response.assert_not_found();
    response
        .assert_head()
        .title("Not Found · CueCan")
        .meta("robots", "noindex, nofollow");
}
