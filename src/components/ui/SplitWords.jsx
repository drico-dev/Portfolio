/**
 * Découpe un texte en mots, chacun dans un masque (overflow hidden), pour
 * les animer en les faisant « monter » depuis le bas. Les mots animables
 * portent la classe `.split-word`.
 *
 * `segments` : liste de { text, className? } pour styliser une partie du texte
 * (ex. le nom en couleur d'accent). Un simple `text` reste possible.
 */
export default function SplitWords({ text, segments, wordClassName = "" }) {
  const parts = segments ?? [{ text }];

  const words = parts.flatMap((segment, segmentIndex) =>
    segment.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word, wordIndex) => ({ word, className: segment.className ?? "", key: `${segmentIndex}-${wordIndex}` }))
  );

  return words.map(({ word, className, key }, index) => (
    <span key={key}>
      <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
        <span className={`split-word inline-block origin-bottom-left ${wordClassName} ${className}`}>{word}</span>
      </span>
      {index < words.length - 1 ? " " : null}
    </span>
  ));
}
