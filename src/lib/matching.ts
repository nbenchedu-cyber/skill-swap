import type { Match, Profile } from "./types";

export function getMatch(me: Profile, other: Profile): Match {
  const theyCanTeach = other.offered_skills.filter((skill) =>
    me.needed_skills.includes(skill)
  );
  const youCanTeach = other.needed_skills.filter((skill) =>
    me.offered_skills.includes(skill)
  );

  return {
    profile: other,
    youCanTeach,
    theyCanTeach,
    reciprocal: theyCanTeach.length > 0 && youCanTeach.length > 0,
    overlapCount: theyCanTeach.length + youCanTeach.length,
  };
}

export function buildMatches(me: Profile, profiles: Profile[]): Match[] {
  return profiles
    .map((profile) => getMatch(me, profile))
    .filter((match) => match.overlapCount > 0)
    .sort((a, b) => {
      if (a.reciprocal !== b.reciprocal) return a.reciprocal ? -1 : 1;
      if (a.overlapCount !== b.overlapCount) {
        return b.overlapCount - a.overlapCount;
      }
      return a.profile.full_name.localeCompare(b.profile.full_name);
    });
}

export function matchReason(match: Match): string {
  if (match.reciprocal) {
    return "A true two-way swap — you both have something the other wants.";
  }
  if (match.theyCanTeach.length > 0) {
    return `They can help with ${match.theyCanTeach[0].toLowerCase()}. You can offer a session in return.`;
  }
  return `They want to learn ${match.youCanTeach[0].toLowerCase()}. Your knowledge is the trade.`;
}
