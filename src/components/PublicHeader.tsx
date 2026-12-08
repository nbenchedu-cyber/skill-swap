import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./Brand";
import { useAuth } from "../context/AuthContext";

export function PublicHeader() {
  const { user } = useAuth();

  return (
    <header className="public-header">
      <div className="public-header-inner">
        <Brand />
        <nav className="public-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#skills">Skills</a>
          <a href="#kolea">ESC Koléa</a>
        </nav>
        <div className="public-header-actions">
          {user ? (
            <Link className="btn btn--primary btn--sm" to="/dashboard">
              Dashboard <ArrowUpRight size={15} />
            </Link>
          ) : (
            <>
              <Link className="text-link" to="/login">
                Log in
              </Link>
              <Link className="btn btn--primary btn--sm" to="/signup">
                Sign up <ArrowUpRight size={15} />
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
