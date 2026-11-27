import type { ImageMetadata } from "astro";

const images = import.meta.glob<{ default: ImageMetadata }>(
    "/src/content/images/*",
    { eager: true },
);

const IMAGE_PATTERN = /!\[[^\]]*\]\(([^)\s]+)\)/;

/**
 * Returns the first image referenced in a markdown body, resolved to its
 * build-time metadata. Project files use their first body line as the hero.
 */
export function heroImage(body: string | undefined): ImageMetadata | undefined {
    const match = body?.match(IMAGE_PATTERN);
    if (!match) return undefined;

    const filename = match[1].split("/").pop();
    if (!filename) return undefined;

    return images[`/src/content/images/${filename}`]?.default;
}
