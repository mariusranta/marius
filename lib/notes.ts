import type { ComponentType } from "react";

type Note = {
  slug: string;
  category: "tech" | "sports";
  title: string;
  summary: string;
  publishedOn?: string;
  Content: ComponentType;
};

const notes: readonly Note[] = [
  {
    slug: "100-km-yllas-pallas-nuts-ultra-marathon",
    category: "sports",
    title: "100 km Ylläs-Pallas NUTS Ultra Marathon",
    summary: "Incoming",
    publishedOn: "2026",
    Content: () => null,
  },
  {
    slug: "946-km-of-cycling",
    category: "sports",
    title: "946 km in 8 days by bike — Turku to Arctic Circle",
    summary: "Incoming",
    publishedOn: "2025",
    Content: () => null,
  },
  {
    slug: "9100-push-ups-in-60-days",
    category: "sports",
    title: "9100 push-ups in 60 days — Challenge",
    summary: "Incoming",
    publishedOn: "2024",
    Content: () => null,
  },
];

export const publishedNotes = notes.filter((note) => Boolean(note.publishedOn));
