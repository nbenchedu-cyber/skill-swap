import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Brand } from "./Brand";

export function PublicFooter() {
  return (
    <footer className="public-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>
            A student-run skill exchange for the next generation of business
            leaders. Built around reciprocity, not transactions.
          </p>
          <span className="footer-location">
            <i />
            ESC Koléa · Algeria
          </span>
        </div>
        <div className="footer-col">
          <span className="footer-label">Explore</span>
          <a href="#how-it-works">How it works</a>
          <a href="#skills">Skill directory</a>
          <a href="#kolea">For ESC Koléa</a>
          <Link to="/about">About us</Link>
          <Link to="/terms">Terms and conditions</Link>
        </div>
        <div className="footer-col">
          <span className="footer-label">Account</span>
          <Link to="/signup">Create profile</Link>
          <Link to="/login">Log in</Link>
          <Link to="/login?demo=1">Demo access</Link>
        </div>
        <div className="footer-col footer-col--wide">
          <span className="footer-label">A simple rule</span>
          <p className="footer-rule">Teach something. Learn something. Keep money out of it.</p>
          <Link className="footer-arrow-link" to="/signup">
            Join the exchange <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SkillSwap</span>
        <span>Designed for ESC Koléa students</span>
        <span>Zero money. Always.</span>
      </div>
    </footer>
  );
}
