# CueCan

CueCan's public site, on [Laravel for Rust](https://github.com/laravel/rust-framework): the landing page for CueCan for Mac, and the Field Guide.

This is a starting point for the redesign. The pages exist and render, but they have no copy, no content, and no styling yet.

## What's here

| Page | URL | Where it lives |
| --- | --- | --- |
| Landing page | `/` | `resources/js/pages/home.tsx`, which is empty |
| Field Guide | `/guides` | `resources/js/pages/guides/index.tsx`, an unstyled list |
| A guide | `/guides/{slug}` | An `.mdx` file in `resources/js/pages/guides` |

- `resources/js/layouts/site.tsx` wraps every page: the header and the footer.
- `resources/js/layouts/guide.tsx` wraps a guide: its title, description, reading time, and table of contents.
- `resources/js/pages/guides/example.mdx` is a placeholder that shows the Field Guide working. It's a draft, so it shows only in debug mode. Delete it when the first real guide goes in.
- `resources/css/app.css` imports Tailwind and nothing else. There are no fonts and no theme.

## Running it

```shell
npm install
npm run dev
```

The site is at `http://localhost:8000`. `npm run dev` runs the server, the queue worker, and Vite together, and restarts the server when a Rust file changes.

The site needs no database. `.env` keeps sessions in a cookie, the cache in memory, and runs jobs as they're dispatched. Switch those to `database` when the application gets a backend.

## Writing a guide

Add an `.mdx` file to `resources/js/pages/guides`. It starts with front matter:

```mdx
---
title: The guide's title
description: One or two sentences for search results and the list of guides.
draft: true
---

The body is MDX: Markdown, plus any React component you import.
```

The file's name is its URL, so `lower-thirds.mdx` is at `/guides/lower-thirds`. A file in a folder, such as `motion/easing.mdx`, is at `/guides/motion/easing`. A file or folder whose name starts with `_` isn't a guide.

A draft shows when `APP_DEBUG` is `true`, and is hidden otherwise.

[Prezet](../prezet) reads the front matter on the server. The fields a guide may have are the `Guide` struct in `src/content.rs`: add a field there to use it in a page. A file with a missing or misspelled field stops the server from starting, and the error names the file.

## Linking to a page

[Riggy](../riggy) generates a TypeScript function for each route, in `resources/js/riggy`. Link with those instead of writing URLs:

```tsx
import { show } from '@/riggy/app/http/handlers/guides';

<Link href={show('lower-thirds')}>Lower thirds</Link>
```

`npm run dev` regenerates them whenever the server restarts. To regenerate them yourself, run `npm run routes`.

## Checking your work

```shell
cargo test
npm run types:check
npm run check
```

The tests render every guide, and follow every link from a guide to another page of the site.

## Not here yet

- The Mac app's download, update feed, and news endpoints.
- Topics and authors. The Field Guide is one flat collection for now.
- A sitemap, and the privacy, terms, and about pages.
- Accounts, the web app, and anything else that needs a database.

## Local dependencies

The framework, Prezet, and Riggy aren't published yet, so `Cargo.toml` points at local checkouts: `../omega-workspace/rust-framework`, `../prezet`, and `../riggy`.
