import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
    loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
    schema: z.object({
        title: z.string(),
        description: z.string().optional(),
        pubDate: z.coerce.date(),
        // Obsidian leaves the key empty, which YAML reads as null.
        draft: z
            .boolean()
            .nullish()
            .transform((value) => value ?? false),
        tags: z
            .array(z.string())
            .nullish()
            .transform((value) => value ?? []),
    }),
});

export const collections = { projects };
