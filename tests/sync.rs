use laravel::testing::prelude::*;

#[laravel::test]
async fn the_sync_page_renders(app: Application) {
    app.get("/sync")
        .await
        .assert_ok()
        .assert_inertia()
        .component("sync");
}
