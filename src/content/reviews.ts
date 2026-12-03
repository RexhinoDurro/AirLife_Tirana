/**
 * AIR LIFE's Google reviews (3 Dec 2026): the old, unclaimed listing has one 5-star rating,
 * about eight years old and without text. There is nothing to quote, so the list is empty
 * and no review cards are shown. Add reviews here, as written, only once real texts exist.
 */
export type Review = { name: string; lang: "sq" | "en"; text: string; topic: string };

export const reviews: Review[] = [];
