import { getCollection, type CollectionEntry } from "astro:content";

export type Built = CollectionEntry<"built">["data"];

let built: Promise<Built> | undefined;

/**
 * The "How I built this site" singleton: the copy of that page in both
 * languages. Fails the build unless there is exactly one file.
 */
export function getBuilt(): Promise<Built> {
  built ??= loadBuilt();
  return built;
}

async function loadBuilt(): Promise<Built> {
  const entries = await getCollection("built");
  if (entries.length !== 1) {
    throw new Error(
      `Invalid content: expected exactly one file in src/content/built/, found ${entries.length}`,
    );
  }
  return entries[0]!.data;
}
