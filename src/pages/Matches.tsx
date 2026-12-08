import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Filter,
  RefreshCw,
  Repeat2,
  SearchX,
  Sparkles,
  Waypoints,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { MatchCard } from "../components/MatchCard";
import { RequestSwapModal } from "../components/RequestSwapModal";
import { fetchProfiles } from "../lib/data";
import { buildMatches } from "../lib/matching";
import { SKILL_GROUPS } from "../lib/constants";
import type { Match } from "../lib/types";

type TypeFilter = "all" | "reciprocal" | "one-way";

export default function Matches() {
  const { profile } = useAuth();
  const [matches, setMatches] = useState<Match[]>([]);
  const [networkSize, setNetworkSize] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [skillFilter, setSkillFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  const load = useCallback(
    async (showSpinner = true) => {
      if (!profile) return;
      if (showSpinner) setLoading(true);
      else setRefreshing(true);
      setError("");
      try {
        const profiles = await fetchProfiles(profile);
        setMatches(buildMatches(profile, profiles));
        setNetworkSize(profiles.length + 1);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load matches.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [profile]
  );

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    return matches.filter((match) => {
      const matchesSkill =
        skillFilter === "all" ||
        match.profile.offered_skills.includes(skillFilter) ||
        match.profile.needed_skills.includes(skillFilter);
      const matchesType =
        typeFilter === "all" ||
        (typeFilter === "reciprocal" && match.reciprocal) ||
        (typeFilter === "one-way" && !match.reciprocal);
      return matchesSkill && matchesType;
    });
  }, [matches, skillFilter, typeFilter]);

  if (!profile) return null;

  const reciprocal = filtered.filter((match) => match.reciprocal);
  const oneWay = filtered.filter((match) => !match.reciprocal);
  const reciprocalCount = matches.filter((match) => match.reciprocal).length;
  const oneWayCount = matches.length - reciprocalCount;
  const hasFilters = skillFilter !== "all" || typeFilter !== "all";

  const resetFilters = () => {
    setSkillFilter("all");
    setTypeFilter("all");
  };

  const handleRequest = (match: Match) => setSelectedMatch(match);

  return (
    <div className="dash-page matches-page">
      <header className="page-head">
        <div>
          <p className="eyebrow">
            <span className="section-num">01</span> Discover
          </p>
          <h1>
            Matches for you<span className="heading-dot">.</span>
          </h1>
          <p className="page-lede">
            Reciprocal matches come first: students whose offers answer your
            needs, and whose needs answer yours.
          </p>
        </div>
        <div className="page-head-actions">
          <span className="live-scan">
            <i /> {networkSize || 1} students scanned
          </span>
          <button
            type="button"
            className="icon-button icon-button--bordered"
            onClick={() => load(false)}
            disabled={refreshing}
            aria-label="Refresh matches"
            title="Refresh matches"
          >
            <RefreshCw size={17} className={refreshing ? "spin" : ""} />
          </button>
        </div>
      </header>

      <section className="match-summary" aria-label="Match summary">
        <div className="summary-cell summary-cell--primary">
          <span className="summary-label">
            <Repeat2 size={14} /> Reciprocal fits
          </span>
          <strong>{String(reciprocalCount).padStart(2, "0")}</strong>
          <p>You can teach each other.</p>
          <span className="summary-graphic" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="summary-cell">
          <span className="summary-label">
            <Waypoints size={14} /> One-way fits
          </span>
          <strong>{String(oneWayCount).padStart(2, "0")}</strong>
          <p>There is still a fair trade to make.</p>
        </div>
        <div className="summary-cell">
          <span className="summary-label">
            <Sparkles size={14} /> Skills in your orbit
          </span>
          <strong>
            {String(
              new Set([...profile.offered_skills, ...profile.needed_skills]).size
            ).padStart(2, "0")}
          </strong>
          <p>Offered and needed, mapped together.</p>
        </div>
        <div className="summary-cell summary-cell--rule">
          <span className="summary-rule-mark">↔</span>
          <p className="summary-rule-copy">
            No price tags. No credits. <strong>One fair swap at a time.</strong>
          </p>
        </div>
      </section>

      <div className="matches-toolbar">
        <div className="toolbar-filter">
          <Filter size={15} />
          <label htmlFor="skill-filter">Filter by module / skill</label>
          <select
            id="skill-filter"
            value={skillFilter}
            onChange={(event) => setSkillFilter(event.target.value)}
          >
            <option value="all">All skills</option>
            {SKILL_GROUPS.map((group) => (
              <optgroup label={group.label} key={group.label}>
                {group.skills.map((skill) => (
                  <option value={skill} key={skill}>
                    {skill}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div className="segmented" role="group" aria-label="Filter by match type">
          <button
            type="button"
            className={typeFilter === "all" ? "is-active" : ""}
            onClick={() => setTypeFilter("all")}
          >
            All
          </button>
          <button
            type="button"
            className={typeFilter === "reciprocal" ? "is-active" : ""}
            onClick={() => setTypeFilter("reciprocal")}
          >
            Reciprocal <span>{reciprocalCount}</span>
          </button>
          <button
            type="button"
            className={typeFilter === "one-way" ? "is-active" : ""}
            onClick={() => setTypeFilter("one-way")}
          >
            One-way <span>{oneWayCount}</span>
          </button>
        </div>
        <span className="toolbar-count">
          {filtered.length} {filtered.length === 1 ? "match" : "matches"}
        </span>
      </div>

      {loading ? (
        <div className="match-skeletons">
          {[0, 1, 2, 3].map((item) => (
            <div className="match-skeleton" key={item}>
              <span />
              <span />
              <span />
              <span />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="state-card state-card--error">
          <SearchX size={28} strokeWidth={1.5} />
          <h3>We couldn't load your matches.</h3>
          <p>{error}</p>
          <button className="btn btn--primary btn--sm" type="button" onClick={() => load()}>
            Try again <RefreshCw size={14} />
          </button>
        </div>
      ) : (
        <>
          {reciprocal.length > 0 && (
            <section className="match-group">
              <div className="match-group-head">
                <div>
                  <span className="group-marker group-marker--cobalt">
                    <Repeat2 size={15} />
                  </span>
                  <div>
                    <h2>Reciprocal matches</h2>
                    <p>You both have what the other needs. These come first.</p>
                  </div>
                </div>
                <span className="group-count">{reciprocal.length}</span>
              </div>
              <div className="matches-grid">
                {reciprocal.map((match, index) => (
                  <MatchCard
                    key={match.profile.id}
                    match={match}
                    onRequest={handleRequest}
                    featured={index === 0 && typeFilter !== "one-way"}
                    index={matches.indexOf(match)}
                  />
                ))}
              </div>
            </section>
          )}

          {oneWay.length > 0 && (
            <section className="match-group">
              <div className="match-group-head">
                <div>
                  <span className="group-marker">
                    <Waypoints size={15} />
                  </span>
                  <div>
                    <h2>One-way opportunities</h2>
                    <p>A strong offer can still become a fair exchange.</p>
                  </div>
                </div>
                <span className="group-count">{oneWay.length}</span>
              </div>
              <div className="matches-grid">
                {oneWay.map((match) => (
                  <MatchCard
                    key={match.profile.id}
                    match={match}
                    onRequest={handleRequest}
                    index={matches.indexOf(match)}
                  />
                ))}
              </div>
            </section>
          )}

          {filtered.length === 0 && (
            <div className="state-card">
              <SearchX size={30} strokeWidth={1.4} />
              <h3>No matches under these filters.</h3>
              <p>
                Try another module or widen the match type. Your next exchange
                might be one filter away.
              </p>
              {hasFilters ? (
                <button className="btn btn--outline btn--sm" onClick={resetFilters}>
                  Clear filters
                </button>
              ) : (
                <Link className="btn btn--primary btn--sm" to="/dashboard/profile">
                  Add more skills <ArrowUpRight size={14} />
                </Link>
              )}
            </div>
          )}
        </>
      )}

      <div className="dashboard-callout">
        <div>
          <span className="callout-mark">↔</span>
          <div>
            <h3>Not seeing the right trade?</h3>
            <p>
              Add another offered skill to your profile — it widens the set of
              reciprocal matches you can form.
            </p>
          </div>
        </div>
        <Link className="btn btn--outline btn--sm" to="/dashboard/profile">
          Edit my skills <ArrowUpRight size={14} />
        </Link>
      </div>

      <RequestSwapModal
        match={selectedMatch}
        open={Boolean(selectedMatch)}
        onClose={() => setSelectedMatch(null)}
        onCreated={() => setSelectedMatch(null)}
      />
    </div>
  );
}
