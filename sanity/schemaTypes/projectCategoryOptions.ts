export const PROJECT_CATEGORIES = [
  "Industrial",
  "Commercial",
  "Warehouse",
  "Manufacturing",
  "Other",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
