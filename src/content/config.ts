import { z, defineCollection } from 'astro:content';

const photosCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.date(),
    location: z.string().optional(),
    camera: z.string().optional(),
    lens: z.string().optional(),
    cover: image(),
    alt: z.string().optional(),
  }),
});

export const collections = {
  'photos': photosCollection,
};
