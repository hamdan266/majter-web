import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list().title("MAJTER Content").items(S.documentTypeListItems());
