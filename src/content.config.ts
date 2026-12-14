import { defineCollection } from "astro:content";
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog-md"}),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        draft: z.boolean().default(false),
        auteur: z.string().default('Toto'),
        tags: z.array(z.string()).optional(),
        categorie: z.enum(['Technologie', 'Voyage', 'Sport']),
    }),
});

export const collections = { blog };