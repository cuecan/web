use laravel::http::Response;
use laravel::url;

pub async fn show() -> Response {
    let sitemap = url::to("/sitemap.xml");
    let body = format!("User-agent: *\nAllow: /\n\nSitemap: {sitemap}\n");

    Response::new(body).with_header("content-type", "text/plain; charset=utf-8")
}
