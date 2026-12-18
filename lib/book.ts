export const BOOK_CURRENCY = "cad";

export const BOOK_EDITIONS = ["paperback"] as const;

export type BookEdition = (typeof BOOK_EDITIONS)[number];

export const BOOK_EDITION_PRICES_IN_CENTS: Record<BookEdition, number> = {
  paperback: 3499,
};

export const BOOK_EDITION_LABELS: Record<BookEdition, string> = {
  paperback: "Softcover",
};

export function getBookEditionLabel(edition: BookEdition): string {
  return BOOK_EDITION_LABELS[edition];
}

export function isBookEdition(value: unknown): value is BookEdition {
  return value === "paperback";
}
