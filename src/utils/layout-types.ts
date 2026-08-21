import type { ComponentProps } from "astro/types";

import CardIssue from "@components/CardIssue.astro";

export interface NotesAsItem {
  collection: string[];
  cover: string;
  dateNote: string;
  tags?: string[];
}

export interface ReadingItem {
  cover: string;
  date: string;
  id: string;
  publisher: string[];
  rating: string;
  seriesType?: string;
  slug: string;
  title: string;
}

export interface ReadingAsNote {
  cover: string;
  dateNote: string;
}

export type TCardIssue = {
  cover: string;
  slug: string;
  tagBottom?: ComponentProps<typeof CardIssue>["tagBottom"];
  tagTop?: ComponentProps<typeof CardIssue>["tagTop"];
  title: string;
  variant?: ComponentProps<typeof CardIssue>["variant"];
};
