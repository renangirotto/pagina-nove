import type { CollectionEntry } from "astro:content";
import type { ComponentProps } from "astro/types";

import type CardIssue from "@components/CardIssue.astro";

import { ROUTES, TAGS } from "@utils/constants";
import { getCoverPath } from "@utils/get-cover-path";

type Params = {
  contentOptions?: {
    avatar?: boolean;
    tags?: boolean;
  };
  reading: CollectionEntry<"readings">;
};

export const formatReadingToCardIssueProps = ({
  contentOptions,
  reading,
}: Params) => {
  const readingFormattedToCard = {
    cover: getCoverPath(
      reading.data.cover,
      reading.data.series,
      reading.data.title,
    ),
    slug: `${ROUTES.readings}${reading.id}`,
    title: reading.data.title,
  } as ComponentProps<typeof CardIssue>;

  if (
    contentOptions?.avatar &&
    reading.data.tags?.includes(TAGS["destaque-da-serie"].id)
  ) {
    readingFormattedToCard.avatar = "star";
    readingFormattedToCard.tagBottom = {
      text: TAGS["destaque-da-serie"].text,
      variant: "blue",
    };
    readingFormattedToCard.variant = "blue";
  }

  if (
    contentOptions?.avatar &&
    reading.data.tags?.includes(TAGS["para-ter-na-estante"].id)
  ) {
    readingFormattedToCard.avatar = "heart";
    readingFormattedToCard.tagBottom = {
      text: TAGS["para-ter-na-estante"].text,
      variant: "orange",
    };
    readingFormattedToCard.variant = "orange";
  }

  return readingFormattedToCard;
};
