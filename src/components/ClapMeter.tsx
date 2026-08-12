import { clapLabel, clapTone } from "@/lib/claps";

type Props = {
  score: number;
  kind: "critic" | "crowd";
  size?: "sm" | "lg";
  showLabel?: boolean;
};

export function ClapMeter({
  score,
  kind,
  size = "sm",
  showLabel = true,
}: Props) {
  const tone = clapTone(score);
  const title = kind === "critic" ? "Critic Claps" : "Crowd Claps";

  return (
    <div
      className={`clap-meter clap-meter--${size} clap-meter--${tone}`}
      title={`${title}: ${score}/10 — ${clapLabel(score)}`}
    >
      <div className="clap-meter__score">
        <span className="clap-meter__number">{score}</span>
        <span className="clap-meter__of">/10</span>
      </div>
      <div className="clap-meter__meta">
        <span className="clap-meter__kind">{title}</span>
        {showLabel ? (
          <span className="clap-meter__label">{clapLabel(score)}</span>
        ) : null}
      </div>
      <div
        className="clap-meter__bar"
        aria-hidden="true"
        style={{ ["--clap-fill" as string]: `${score * 10}%` }}
      />
    </div>
  );
}
