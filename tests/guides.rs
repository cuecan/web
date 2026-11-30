use app::content::{Guide, GuideVideo};
use laravel::head::Head;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_guides_index_lists_its_guides(app: Application) {
    let guides = prezet::entries::<Guide>().await.unwrap();

    assert!(
        !guides.is_empty(),
        "expected at least one user guide in resources/js/pages/guides"
    );

    app.get("/guides")
        .await
        .assert_ok()
        .assert_inertia()
        .component("guides/index")
        .has_count("guides", guides.len());
}

#[laravel::test]
async fn every_guide_renders_as_its_own_page(app: Application) {
    for guide in prezet::entries::<Guide>().await.unwrap().iter() {
        let response = app.get(format!("/guides/{}", guide.slug)).await;
        let page = response.assert_ok().assert_inertia();

        // `component(..)` also looks for a page file, and doesn't accept the `mdx` extension yet...
        assert_eq!(page.page().component, guide.component);
        page.equals("guide.title", &guide.front.title);

        response
            .assert_head()
            .title(&format!("{} · CueCan", guide.front.title))
            .meta("og:type", "article")
            .schema("Article")
            .schema("BreadcrumbList");
    }
}

#[laravel::test]
async fn a_guide_that_does_not_exist_is_not_found(app: Application) {
    app.get("/guides/no-such-guide").await.assert_not_found();
}

#[laravel::test]
async fn guides_link_to_pages_that_exist(app: Application) {
    for guide in prezet::entries::<Guide>().await.unwrap().iter() {
        for link in guide.links.iter().filter(|link| link.is_internal()) {
            let response = app.get(&link.url).await;

            assert!(
                response.status().is_success(),
                "`{}` links to `{}` on line {}, which responds with {}",
                guide.slug,
                link.url,
                link.line,
                response.status()
            );
        }
    }
}

#[test]
fn youtube_guide_video_builds_valid_video_object_jsonld() {
    let guide = Guide {
        title: "Aspect-first recording".into(),
        description: "Frame 16:9 and 9:16 before you record.".into(),
        image: None,
        order: Some(1),
        draft: false,
        video: Some(GuideVideo {
            youtube: Some("https://youtu.be/abc123XYZ99?t=12".into()),
            src: None,
            title: None,
            description: None,
            thumbnail: None,
            upload_date: Some("2026-11-28".into()),
            duration: Some("PT2M30S".into()),
            caption: None,
        }),
        videos: vec![],
    };

    let schema = guide.video.as_ref().unwrap().to_schema(&guide).unwrap();
    let json = serde_json::to_value(&schema).unwrap();

    assert_eq!(json["name"], "Aspect-first recording");
    assert_eq!(json["description"], "Frame 16:9 and 9:16 before you record.");
    assert_eq!(json["thumbnailUrl"], "https://i.ytimg.com/vi/abc123XYZ99/hqdefault.jpg");
    assert_eq!(json["uploadDate"], "2026-11-28");
    assert_eq!(json["duration"], "PT2M30S");
    assert_eq!(json["embedUrl"], "https://www.youtube-nocookie.com/embed/abc123XYZ99");
    assert_eq!(json["contentUrl"], "https://www.youtube.com/watch?v=abc123XYZ99");

    // Ensure `From<&Guide> for Head` attaches the schema cleanly without panicking.
    let _head: Head = (&guide).into();
}

#[test]
fn self_hosted_guide_video_omits_youtube_embed_url() {
    let guide = Guide {
        title: "Transcript editing".into(),
        description: "Cut retakes and silences in the transcript.".into(),
        image: None,
        order: Some(2),
        draft: false,
        video: Some(GuideVideo {
            youtube: None,
            src: Some("https://cuecan.com/videos/transcript-editing.mp4".into()),
            title: Some("Editing takes in the transcript".into()),
            description: None,
            thumbnail: Some("https://cuecan.com/images/transcript-poster.jpg".into()),
            upload_date: Some("2026-11-28".into()),
            duration: None,
            caption: None,
        }),
        videos: vec![],
    };

    let schema = guide.video.as_ref().unwrap().to_schema(&guide).unwrap();
    let json = serde_json::to_value(&schema).unwrap();

    assert_eq!(json["name"], "Editing takes in the transcript");
    assert_eq!(json["contentUrl"], "https://cuecan.com/videos/transcript-editing.mp4");
    assert_eq!(json["thumbnailUrl"], "https://cuecan.com/images/transcript-poster.jpg");
    assert!(json.get("embedUrl").is_none());
    assert!(json.get("duration").is_none());
}
