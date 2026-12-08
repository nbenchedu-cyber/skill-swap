import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Brand } from "../components/Brand";

export default function NotFound() {
  return (
    <div className="not-found">
      <header>
        <Brand />
        <Link to="/" className="text-link">
          Back home
        </Link>
      </header>
      <main>
        <span className="not-found-code">404 / NO SWAP HERE</span>
        <h1>
          This page is
          <br />
          <em>off the grid.</em>
        </h1>
        <p>
          The link may have expired, or someone traded it away. Return to the
          exchange and find a fresh match.
        </p>
        <div>
          <Link to="/" className="btn btn--primary">
            <ArrowLeft size={16} /> Back to SkillSwap
          </Link>
          <Link to="/dashboard" className="btn btn--outline">
            My matches <ArrowUpRight size={15} />
          </Link>
        </div>
      </main>
    </div>
  );
}
