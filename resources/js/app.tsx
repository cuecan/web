import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';

import GuideLayout from './layouts/guide';
import SiteLayout from './layouts/site';

void createInertiaApp({
    serverHead: true,
    // The `.mdx` files in resources/js/pages are pages too. Prezet tells the server about them...
    pages: {
        path: './pages',
        extension: ['.tsx', '.mdx'],
    },
    layout: (name) => {
        if (name === 'Error' || name === 'sync') {
            return null;
        }

        return name.startsWith('guides/') && name !== 'guides/index' ? [SiteLayout, GuideLayout] : SiteLayout;
    },
    progress: {
        color: '#e77539',
    },
});

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
