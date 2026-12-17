import type { AbcTablature } from "@domain/abc-tablature";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

interface AbcScoreProps {
  /** ABC notation, as written in the `{start_of_abc}` section. */
  source: string;
  /** Semitones, applied to the notes, chord symbols and key of the tune. */
  transposition?: number;
  /** Draws a tablature staff under the notes. */
  tablature?: AbcTablature | null;
  className?: string;
}

/** Engraves ABC notation as SVG. abcjs is loaded on demand: most songs have no ABC. */
export function AbcScore({ source, transposition = 0, tablature, className }: AbcScoreProps) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  // Primitives, so a new tablature object on each render does not redraw the score
  const instrument = tablature?.instrument;
  const capo = tablature?.capo;

  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    let cancelled = false;
    setFailed(false);
    import("abcjs")
      .then((abcjs) => {
        if (cancelled) return;
        const [tune] = abcjs.renderAbc(target, source, {
          responsive: "resize",
          add_classes: true,
          visualTranspose: transposition,
          tablature: instrument ? [{ instrument, capo }] : undefined,
        });
        // A tune without a single line of music is unreadable ABC: show it as written
        if (!tune || tune.lines.length === 0) setFailed(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      target.replaceChildren();
    };
  }, [source, transposition, instrument, capo]);

  return (
    <>
      <div
        ref={ref}
        className={failed ? "hidden" : className}
        role="img"
        aria-label={t("chordpro.abcScore")}
      />
      {failed && (
        <pre className={`overflow-x-auto font-mono whitespace-pre ${className ?? ""}`}>
          {source}
        </pre>
      )}
    </>
  );
}
