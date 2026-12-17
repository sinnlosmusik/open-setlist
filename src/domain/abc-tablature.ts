import { normalizePart, PART } from "./parts";

export interface AbcTablature {
  instrument: "guitar" | "violin";
  /** Fret of the capo: the tab counts frets from it. Guitar only. */
  capo?: number;
}

/** Tablature abcjs can draw under a section written `for=<instrument>`, or null. */
export function abcTablature(instrument: string | undefined, capo?: number): AbcTablature | null {
  if (!instrument) return null;
  switch (normalizePart(instrument)) {
    case PART.guitar:
      return capo ? { instrument: "guitar", capo } : { instrument: "guitar" };
    case PART.violin:
      return { instrument: "violin" };
    default:
      return null;
  }
}
