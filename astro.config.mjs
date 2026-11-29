// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import obsidianImageSize from './src/lib/obsidian-image-size.mjs';

// GitHub Pages serves project sites from /<repo>/, so every URL the build emits
// needs that prefix. Set BASE_PATH="" to publish from a domain root instead
// (e.g. a custom domain via public/CNAME).
const base = process.env.BASE_PATH ?? '/Portfolio';

// https://astro.build/config
export default defineConfig({
    site: 'https://tahn04.github.io',
    base,
    image: {
        layout: 'constrained',
        responsiveStyles: true,
    },
    markdown: {
        // Lets `![alt|189x326](image.webp)` size images, the way Obsidian does.
        processor: satteri({ hastPlugins: [obsidianImageSize] }),
    },
});
