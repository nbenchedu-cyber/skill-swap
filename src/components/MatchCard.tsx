import {
  ArrowUpRight,
  BookOpen,
  CalendarClock,
  Repeat2,
  Sparkles,
} from "lucide-react";
import { Monogram } from "./Monogram";
import { matchReason } from "../lib/matching";
import { SKILL_META } from "../lib/constants";
import type { Match } from "../lib/types";

function skillLabel(skill: string) {
  return SKILL_META[skill]?.code ?? "SKILL";
}

export function MatchCard({
  match,
  onRequest,
  featured = false,
  index,
}: {
  match: Match;
  onRequest: (match: Match) => void;
  featured?: boolean;
  index: number;
}) {
  return (
    <article
      className={`match-card ${match.reciprocal ? "is-reciprocal" : ""} ${
        featured ? "is-featured" : ""
      }`}
    >
      <span className="match-card-accent" aria-hidden="true" />
      <header className="match-card-head">
        <div className="match-person">
          <Monogram
            name={match.profile.full_name}
            size={featured ? "lg" : "md"}
            tone={match.reciprocal ? "navy" : undefined}
          />
          <div className="match-person-copy">
            <div className="match-name-row">
              <h3>{match.profile.full_name}</h3>
              {featured && <span className="featured-label">Top reciprocal</span>}
            </div>
            <p>
              {match.profile.level} · {match.profile.school}
            </p>
          </div>
        </div>
        <div className="match-card-badges">
          {match.reciprocal ? (
            <span className="badge badge--cobalt">
              <Repeat2 size={12} /> Reciprocal
            </span>
          ) : (
            <span className="badge badge--outline">One-way</span>
          )}
          <span className="match-index">M/{String(index + 1).padStart(2, "0")}</span>
        </div>
      </header>

      <p className="match-bio">{match.profile.bio || "No bio added yet."}</p>

      <div className="match-trade">
        <div className="match-trade-col">
          <span className="match-trade-label">
            <BookOpen size={13} /> They can teach you
          </span>
          <div className="match-skill-tags">
            {match.theyCanTeach.length > 0 ? (
              match.theyCanTeach.map((skill) => (
                <span className="skill-tag skill-tag--cobalt" key={skill}>
                  <i>{skillLabel(skill)}</i>
                  {skill}
                </span>
              ))
            ) : (
              <span className="match-empty-skill">No direct overlap yet</span>
            )}
          </div>
        </div>
        <div className="match-trade-col">
          <span className="match-trade-label">
            <Sparkles size={13} /> You can teach them
          </span>
          <div className="match-skill-tags">
            {match.youCanTeach.length > 0 ? (
              match.youCanTeach.map((skill) => (
                <span className="skill-tag" key={skill}>
                  <i>{skillLabel(skill)}</i>
                  {skill}
                </span>
              ))
            ) : (
              <span className="match-empty-skill">Open to a fair counter-offer</span>
            )}
          </div>
        </div>
      </div>

      <div className="match-reason">
        <Repeat2 size={14} />
        <span>{matchReason(match)}</span>
      </div>

      <footer className="match-card-foot">
        <span className="match-availability">
          <CalendarClock size={14} />
          {match.profile.availability || "Availability to confirm"}
        </span>
        <button
          type="button"
          className={`btn ${match.reciprocal ? "btn--primary" : "btn--outline"} btn--sm`}
          onClick={() => onRequest(match)}
        >
          Request swap <ArrowUpRight size={14} />
        </button>
      </footer>
    </article>
  );
}
