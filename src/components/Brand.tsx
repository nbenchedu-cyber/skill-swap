import { Link } from "react-router-dom";

export function Brand({ to = "/" }: { to?: string }) {
  return (
    <Link className="brand" to={to} aria-label="SkillSwap home">
      <span className="brand-mark" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="brand-word">
        Skill<span>Swap</span>
      </span>
    </Link>
  );
}
