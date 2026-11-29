// Astro prefixes generated asset URLs with `base` for us, but hand-written
// internal links have to do it themselves. These two helpers keep that in one
// place so a link that works in `astro dev` also works on GitHub Pages.

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Turns a root-relative path into a deployable URL: `/about` → `/Portfolio/about`. */
export function withBase(path: string): string {
    return `${base}${path}`;
}

/** Removes `base` from a URL pathname: `/Portfolio/about` → `/about`. */
export function withoutBase(pathname: string): string {
    if (!base) return pathname;
    return pathname === base ? "/" : pathname.slice(base.length) || "/";
}
