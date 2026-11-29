// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import obsidianImageSize from './src/lib/obsidian-image-size.mjs';

// https://astro.build/config
export default defineConfig({
    image: {
        layout: 'constrained',
        responsiveStyles: true,
    },
    markdown: {
        // Lets `![alt|189x326](image.webp)` size images, the way Obsidian does.
        processor: satteri({ hastPlugins: [obsidianImageSize] }),
    },
});
