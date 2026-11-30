use std::fmt::Write as _;
use std::sync::Arc;

use laravel::http::Response;
use laravel::url;
use prezet::Entry;

use crate::content::Guide;

pub async fn show() -> laravel::Result<Response> {
    let entries: Arc<[Entry<Guide>]> = prezet::entries().await?;
    let mut guides: Vec<_> = entries.iter().filter(|guide| !guide.front.draft).collect();
    guides.sort_by(|a, b| {
        a.front
            .order
            .unwrap_or(u32::MAX)
            .cmp(&b.front.order.unwrap_or(u32::MAX))
            .then_with(|| a.slug.cmp(&b.slug))
    });

    let mut paths = vec![
        "/".to_owned(),
        "/guides".to_owned(),
        "/mac/privacy".to_owned(),
        "/sync".to_owned(),
    ];
    for guide in guides {
        paths.push(format!("/guides/{}", guide.slug));
    }

    let mut xml = String::from(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n",
    );
    for path in paths {
        let loc = escape_xml(&url::to(&path));
        let _ = writeln!(xml, "  <url><loc>{loc}</loc></url>");
    }
    xml.push_str("</urlset>\n");

    Ok(Response::new(xml).with_header("content-type", "application/xml; charset=utf-8"))
}

fn escape_xml(input: &str) -> String {
    let mut out = String::with_capacity(input.len());
    for ch in input.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&apos;"),
            _ => out.push(ch),
        }
    }
    out
}
