import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "zod";

const projects = defineCollection({
  loader: file("src/content/projects.json"),
  schema: z.object({
    title: z.string(),
    blurb: z.string(),
    description: z.string(),
    tags: z.array(z.string()).min(1),
    stack: z.array(z.string()).min(1),
    year: z.number().int(),
    github: z.url().optional(),
    demo: z.url().optional(),
    featured: z.boolean(),
    scope: z.enum(["weekend", "few weeks", "ongoing"]),
  }),
});

const competitions = defineCollection({
  loader: file("src/content/competitions.json"),
  schema: z.object({
    name: z.string(),
    fullName: z.string().optional(),
    date: z.coerce.date(),
    dateLabel: z.string().optional(),
    location: z.string().optional(),
    type: z.string(),
    what: z.string(),
    result: z.string().optional(),
    division: z.string().optional(),
    ppg: z.number().optional(),
    individualRank: z.string().optional(),
    link: z.url().optional(),
    playerLink: z.url().optional(),
    teamLink: z.url().optional(),
    events: z
      .array(
        z.object({
          name: z.string(),
          result: z.string(),
          points: z.number().optional(),
          link: z.url().optional(),
        }),
      )
      .optional(),
  }),
});

export const collections = { projects, competitions };
