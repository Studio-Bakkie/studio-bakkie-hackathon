// Inhoud van de pagina's. De teksten staan in shared/inhoud/<laag>/, niet in de componenten.
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { lagen } from './lib/lagen';

const link = z.object({ tekst: z.string(), href: z.string() });

// Overzicht: momenten (hoe we starten) en de recap bij de meerwaarde, als stapkaarten.
const stap = z.object({
  volgorde: z.number(),
  anker: z.string().optional(),
  label: z.string(),
  titel: z.string(),
  intro: z.string().optional(),
  link: link.optional(),
  laag: z.string(),
});

export const collections = {
  momenten: defineCollection({ loader: lagen('overzicht/momenten'), schema: stap }),
  recap: defineCollection({ loader: lagen('overzicht/recap'), schema: stap }),
  themas: defineCollection({
    loader: lagen('overzicht/themas'),
    schema: z.object({
      nr: z.number(),
      titel: z.string(),
      kaart: z.string(),
      lead: z.string(),
      icoon: z.string(),
      links: z.array(z.object({ titel: z.string(), href: z.string(), soort: z.string() })).default([]),
      voorMerk: z.string().optional(),
      laag: z.string(),
    }),
  }),
  site: defineCollection({
    loader: lagen('site'),
    schema: z.object({}).passthrough(),
  }),
};
