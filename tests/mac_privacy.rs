use laravel::testing::prelude::*;

#[laravel::test]
async fn the_mac_privacy_page_renders(app: Application) {
    app.get("/mac/privacy")
        .await
        .assert_ok()
        .assert_inertia()
        .component("mac/privacy");
}
