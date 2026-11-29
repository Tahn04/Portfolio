/**
 * Honours Obsidian's image size syntax — `![alt|320](img.png)` or
 * `![alt|320x180](img.png)`. The size is stripped from the alt text (where it
 * would otherwise be announced by screen readers) and applied as width/height
 * attributes on the rendered image.
 *
 * Astro 7 renders Markdown with Sätteri, so this is a Sätteri hast plugin: a
 * plain object with a `name` and tag-filtered visitors.
 */
const SIZE = /^(.*?)\|(\d+)(?:x(\d+))?$/;

export default {
    name: "obsidian-image-size",
    element: {
        filter: ["img"],
        visit(node, ctx) {
            const alt = node.properties?.alt;
            if (typeof alt !== "string") return;

            const match = SIZE.exec(alt);
            if (!match) return;

            const [, text, width, height] = match;

            ctx.setProperty(node, "alt", text.trim());
            ctx.setProperty(node, "width", Number(width));
            if (height) ctx.setProperty(node, "height", Number(height));
            ctx.setProperty(node, "sizes", `${width}px`);
        },
    },
};
