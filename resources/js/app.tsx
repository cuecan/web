import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';

import SiteLayout from './layouts/site';

void createInertiaApp({
    serverHead: true,
    layout: (name) => (name === 'Error' || name === 'sync' ? null : SiteLayout),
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
