import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="legal-page">
      <header>
        <div className="container header-grid">
          <Link to="/" className="brand" aria-label="SkillSwap home">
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
          <Link to="/" className="text-link">
            Back home
          </Link>
        </div>
      </header>
      <main>
        <div className="container legal-content">
          <h1>About SkillSwap</h1>
          <p className="eyebrow">Student skill exchange for ESC Koléa</p>

          <h2>Our Mission</h2>
          <p>
            SkillSwap is built on a simple idea: every student has something to
            teach, and something to learn. We connect business and management
            students at ESC Koléa to exchange skills directly — accounting for
            Excel, marketing for public speaking, macroeconomics for graphic
            design — with zero money changing hands.
          </p>

          <h2>How It Works</h2>
          <ol>
            <li>
              <strong>Create your profile.</strong> Add your school, study
              level, bio, availability, and the skills you can offer and need.
            </li>
            <li>
              <strong>Find a match.</strong> We surface reciprocal matches
              first — students whose offered skills answer your needs, and
              whose needs answer yours.
            </li>
            <li>
              <strong>Request a swap.</strong> Propose a topic, skill, and time
              slot. Meet on campus and trade knowledge.
            </li>
          </ol>

          <h2>Why SkillSwap?</h2>
          <ul>
            <li><strong>No money.</strong> No payments, invoices, or credits. Ever.</li>
            <li><strong>Student-first.</strong> Built for business and management students, by students.</li>
            <li><strong>Reciprocal.</strong> Two-way matches rise to the top.</li>
            <li><strong>No stock avatars.</strong> Clean geometric monograms instead of generic faces.</li>
          </ul>

          <h2>Our Values</h2>
          <ul>
            <li><strong>Reciprocity:</strong> Give knowledge, get knowledge.</li>
            <li><strong>Accessibility:</strong> Every student can participate, regardless of budget.</li>
            <li><strong>Community:</strong> Stronger cohorts through peer-to-peer teaching.</li>
          </ul>

          <h2>Who We Are</h2>
          <p>
            SkillSwap is designed specifically for ESC Koléa business and
            management students, from L1 fundamentals to M2 specialisms. It is
            a campus-first platform that keeps the exchange local, personal, and
            free.
          </p>

          <div className="legal-note">
            SkillSwap · ESC Koléa · Zero money. Always.
          </div>
        </div>
      </main>
    </div>
  );
}
