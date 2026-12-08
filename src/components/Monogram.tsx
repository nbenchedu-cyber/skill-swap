import { initials } from "../lib/constants";

type Tone = "navy" | "cobalt" | "outline" | "slate";

function toneFromName(name: string): Tone {
  const sum = name
    .split("")
    .reduce((total, character) => total + character.charCodeAt(0), 0);
  return (["navy", "cobalt", "outline", "slate"] as Tone[])[sum % 4];
}

export function Monogram({
  name,
  size = "md",
  tone,
  className = "",
}: {
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`monogram monogram--${size} monogram--${tone ?? toneFromName(name)} ${className}`}
      aria-hidden="true"
    >
      <span className="monogram-rule monogram-rule--h" />
      <span className="monogram-rule monogram-rule--v" />
      <span className="monogram-text">{initials(name)}</span>
      <span className="monogram-corner" />
    </span>
  );
}
