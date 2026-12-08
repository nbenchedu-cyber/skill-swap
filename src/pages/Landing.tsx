import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Handshake,
  Languages,
  Mic2,
  PenTool,
  Repeat2,
  TableProperties,
  Tags,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PublicHeader } from "../components/PublicHeader";
import { PublicFooter } from "../components/PublicFooter";
import { Monogram } from "../components/Monogram";
import { ACADEMIC_SKILLS, SKILL_META } from "../lib/constants";
import { useAuth } from "../context/AuthContext";

const practicalMeta = [
  {
    skill: "Excel & Data Analysis",
    icon: TableProperties,
    note: "Formulas, pivots and clean models.",
  },
  {
    skill: "Graphic Design",
    icon: PenTool,
    note: "Decks, identities and visual systems.",
  },
  {
    skill: "Public Speaking",
    icon: Mic2,
    note: "Pitch structure, delivery and Q&A.",
  },
  {
    skill: "English & French",
    icon: Languages,
    note: "Fluency, writing and oral confidence.",
  },
];

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="landing">
      <PublicHeader />
      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow hero-eyebrow">
                <span className="eyebrow-mark" />
                Student-only skill exchange
                <span className="hero-eyebrow-tag">ESC Koléa</span>
              </div>
              <h1>
                Exchange skills
                <br />
                between students.
                <br />
                <em>Zero money.</em>
              </h1>
              <p className="hero-lede">
                Trade what you know for what you want to learn. Accounting for
                Excel. Marketing for public speaking. Real reciprocity, built
                for business students.
              </p>
              <div className="hero-actions">
                <Link className="btn btn--primary btn--lg" to={user ? "/dashboard" : "/signup"}>
                  {user ? "Open your dashboard" : "Create your profile"}
                  <ArrowUpRight size={18} />
                </Link>
                <a className="btn btn--ghost btn--lg" href="#how-it-works">
                  See how it works <ArrowDownRight size={18} />
                </a>
              </div>
              <div className="hero-proof">
                <span className="proof-item">
                  <i />
                  Reciprocal-first matching
                </span>
                <span className="proof-item">9 core skills</span>
                <Link className="proof-demo" to="/login?demo=1">
                  Try the demo <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-stage">
                <div className="stage-head">
                  <span>Live exchange / 024</span>
                  <span className="stage-status">
                    <i /> Open
                  </span>
                </div>
                <div className="stage-canvas">
                  <span className="stage-cross stage-cross--one" />
                  <span className="stage-cross stage-cross--two" />
                  <span className="stage-big-mark" aria-hidden="true">
                    ↔
                  </span>

                  <article className="stage-profile stage-profile--you">
                    <div className="stage-profile-top">
                      <Monogram name="Yasmine Amrani" size="sm" tone="navy" />
                      <span className="stage-role">You</span>
                      <span className="stage-index">01</span>
                    </div>
                    <h3>Yasmine A.</h3>
                    <p>L3 · ESC Koléa</p>
                    <div className="stage-skill-block">
                      <span>
                        Offers <strong>Financial Accounting</strong>
                      </span>
                      <span>
                        Needs <strong>Excel &amp; Data Analysis</strong>
                      </span>
                    </div>
                  </article>

                  <div className="stage-match">
                    <span className="stage-match-icon">
                      <Repeat2 size={16} />
                    </span>
                    <span>Reciprocal</span>
                  </div>

                  <article className="stage-profile stage-profile--them">
                    <div className="stage-profile-top">
                      <Monogram name="Amine Khelifi" size="sm" tone="cobalt" />
                      <span className="stage-role">Match</span>
                      <span className="stage-index">02</span>
                    </div>
                    <h3>Amine K.</h3>
                    <p>M1 · ESC Koléa</p>
                    <div className="stage-skill-block">
                      <span>
                        Offers <strong>Excel &amp; Data Analysis</strong>
                      </span>
                      <span>
                        Needs <strong>Financial Accounting</strong>
                      </span>
                    </div>
                  </article>

                  <div className="stage-caption">
                    <span>01</span>
                    Both sides get what they came for.
                  </div>
                </div>
                <div className="stage-foot">
                  <span>No cash involved</span>
                  <span>1 skill ↔ 1 skill</span>
                </div>
              </div>
              <div className="hero-visual-note">
                <span className="note-line" />
                A fair trade, mapped in one view.
              </div>
            </div>
          </div>

          <div className="container hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-index">01</span>
              <div>
                <strong>Reciprocal first</strong>
                <span>Two-way matches rise to the top.</span>
              </div>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-index">02</span>
              <div>
                <strong>Cohort aware</strong>
                <span>From L1 fundamentals to M2 specialisms.</span>
              </div>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-index">03</span>
              <div>
                <strong>One rule</strong>
                <span>No payments. No credits. Just exchange.</span>
              </div>
            </div>
          </div>
        </section>

        <div className="exchange-rail" aria-hidden="true">
          <div className="exchange-rail-track">
            {[0, 1].map((set) => (
              <div className="exchange-rail-set" key={set}>
                <span>Financial Accounting</span>
                <b>↔</b>
                <span>Excel &amp; Data Analysis</span>
                <i>·</i>
                <span>B2B &amp; Digital Marketing</span>
                <b>↔</b>
                <span>Public Speaking</span>
                <i>·</i>
                <span>Inferential Statistics</span>
                <b>↔</b>
                <span>Graphic Design</span>
                <i>·</i>
                <span>Macroeconomics</span>
                <b>↔</b>
                <span>English &amp; French</span>
                <i>·</i>
              </div>
            ))}
          </div>
        </div>

        <section className="section how-section" id="how-it-works">
          <div className="container">
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow">
                  <span className="section-num">01</span> The barter flow
                </p>
                <h2>
                  Three steps.
                  <br />
                  One fair <em>exchange.</em>
                </h2>
              </div>
              <div className="section-heading-side">
                <p>
                  SkillSwap is deliberately simple. Tell us what you can teach,
                  tell us what you need, and we will surface the students whose
                  skills complete the loop.
                </p>
                <span className="side-rule" />
                <span className="small-label">No tutors · No invoices · No awkward pricing</span>
              </div>
            </div>

            <div className="steps-grid">
              <article className="step-card">
                <div className="step-top">
                  <span className="step-number">01</span>
                  <UserRound size={20} strokeWidth={1.7} />
                </div>
                <div className="step-visual step-visual--profile" aria-hidden="true">
                  <Monogram name="Yasmine Amrani" size="sm" tone="navy" />
                  <span className="fake-lines">
                    <i className="is-long" />
                    <i />
                  </span>
                  <span className="fake-level">L3</span>
                </div>
                <h3>Create your profile</h3>
                <p>
                  Add your school, study level, a short bio and your availability.
                  No photo required — your geometric monogram does the work.
                </p>
              </article>

              <article className="step-card">
                <div className="step-top">
                  <span className="step-number">02</span>
                  <Tags size={20} strokeWidth={1.7} />
                </div>
                <div className="step-visual step-visual--skills" aria-hidden="true">
                  <div>
                    <span>Offered</span>
                    <i>Financial Accounting</i>
                    <i>English &amp; French</i>
                  </div>
                  <div>
                    <span>Needed</span>
                    <i>Excel &amp; Data Analysis</i>
                  </div>
                </div>
                <h3>Set offered &amp; needed skills</h3>
                <p>
                  Pick the modules you can explain and the ones you want help
                  with. Precision makes the matching smarter.
                </p>
              </article>

              <article className="step-card">
                <div className="step-top">
                  <span className="step-number">03</span>
                  <Handshake size={20} strokeWidth={1.7} />
                </div>
                <div className="step-visual step-visual--match" aria-hidden="true">
                  <span className="match-node">YA</span>
                  <span className="match-line">
                    <Repeat2 size={13} />
                  </span>
                  <span className="match-node is-cobalt">AK</span>
                  <span className="match-stamp">
                    <Check size={11} /> Swap
                  </span>
                </div>
                <h3>Match &amp; swap</h3>
                <p>
                  Review reciprocal matches first, propose a topic and a time
                  slot, then meet on campus. The exchange starts with a request.
                </p>
              </article>
            </div>

            <div className="flow-note">
              <span className="flow-note-icon">
                <Repeat2 size={15} />
              </span>
              <p>
                <strong>A reciprocal match</strong> means you can teach each
                other — their offered skills answer your needs, and yours answer
                theirs.
              </p>
              <Link to="/signup" className="inline-link">
                Start a swap <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-heading section-heading--split skills-heading">
              <div>
                <p className="eyebrow">
                  <span className="section-num">02</span> The skill directory
                </p>
                <h2>
                  What students
                  <br />
                  are <em>exchanging.</em>
                </h2>
              </div>
              <div className="section-heading-side">
                <p>
                  Core curriculum on one side, career-ready craft on the other.
                  Every listed skill is something a fellow student can actually
                  teach you.
                </p>
                <div className="directory-count">
                  <strong>09</strong>
                  <span>skills<br />in circulation</span>
                </div>
              </div>
            </div>

            <div className="skill-directory">
              <div className="academic-panel">
                <div className="panel-head">
                  <div className="panel-head-title">
                    <BookOpen size={18} strokeWidth={1.7} />
                    <span>Academic modules</span>
                  </div>
                  <span className="panel-code">TRACK A / CORE</span>
                </div>
                <div className="academic-list">
                  {ACADEMIC_SKILLS.map((skill, index) => (
                    <div className="academic-row" key={skill}>
                      <span className="academic-index">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="academic-name">
                        <strong>{skill}</strong>
                        <span>{SKILL_META[skill].code} · Peer-taught</span>
                      </div>
                      <span className="academic-arrow">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  ))}
                </div>
                <div className="panel-foot">
                  <span>Five core modules</span>
                  <span>Explained by students who passed them</span>
                </div>
              </div>

              <div className="practical-panel">
                <div className="panel-head">
                  <div className="panel-head-title">
                    <Tags size={18} strokeWidth={1.7} />
                    <span>Practical skills</span>
                  </div>
                  <span className="panel-code">TRACK B / CRAFT</span>
                </div>
                <div className="practical-grid">
                  {practicalMeta.map(({ skill, icon: Icon, note }, index) => (
                    <article className="practical-card" key={skill}>
                      <div className="practical-top">
                        <span className="practical-icon">
                          <Icon size={19} strokeWidth={1.7} />
                        </span>
                        <span className="practical-code">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <h3>{skill}</h3>
                      <p>{note}</p>
                      {skill === "Excel & Data Analysis" && (
                        <span className="popular-tag">Most requested</span>
                      )}
                    </article>
                  ))}
                </div>
                <div className="panel-foot">
                  <span>Four practical tracks</span>
                  <span>Portfolio and career ready</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section campus-section" id="kolea">
          <div className="container campus-grid">
            <div className="campus-copy">
              <p className="eyebrow eyebrow--light">
                <span className="section-num">03</span> Built for ESC Koléa
              </p>
              <h2>
                The campus already
                <br />
                has every skill <em>it needs.</em>
              </h2>
              <p className="campus-lede">
                Somewhere between L1 and M2 is a student who has already solved
                your problem. SkillSwap makes that introduction deliberate,
                reciprocal and free.
              </p>
              <ul className="campus-list">
                <li>
                  <span>01</span>
                  Made for business and management modules
                </li>
                <li>
                  <span>02</span>
                  Cohort-aware profiles, from L1 to M2
                </li>
                <li>
                  <span>03</span>
                  Campus-first, money-free exchanges
                </li>
              </ul>
              <div className="campus-actions">
                <Link className="btn btn--cobalt btn--lg" to="/signup">
                  Join the exchange <ArrowUpRight size={18} />
                </Link>
                <Link className="text-link text-link--light" to="/login">
                  Log in
                </Link>
              </div>
            </div>

            <div className="campus-board">
              <div className="board-head">
                <span>ESC Koléa / Skill exchange</span>
                <span className="board-status">
                  <i /> Live
                </span>
              </div>
              <div className="board-grid" aria-hidden="true">
                <span className="board-block board-block--navy" />
                <span className="board-block board-block--line" />
                <span className="board-block board-block--cobalt" />
                <span className="board-block board-block--outline" />
                <span className="board-block board-block--line" />
                <span className="board-block board-block--navy-dark" />
                <span className="board-block board-block--line" />
                <span className="board-block board-block--outline" />
                <span className="board-block board-block--line" />
              </div>
              <div className="board-swaps">
                <div className="board-swap">
                  <span className="board-swap-pair">Financial Accounting</span>
                  <span className="board-swap-icon">
                    <Repeat2 size={13} />
                  </span>
                  <span className="board-swap-pair">Excel &amp; Data Analysis</span>
                  <span className="board-swap-badge">Reciprocal</span>
                </div>
                <div className="board-swap">
                  <span className="board-swap-pair">B2B &amp; Marketing</span>
                  <span className="board-swap-icon">
                    <Repeat2 size={13} />
                  </span>
                  <span className="board-swap-pair">Public Speaking</span>
                  <span className="board-swap-badge">Reciprocal</span>
                </div>
              </div>
              <div className="board-note">
                <span className="board-note-mark">“</span>
                <p>The best tutor is usually two rows away.</p>
                <span className="board-note-author">Student exchange principle</span>
              </div>
              <div className="board-foot">
                <div>
                  <strong>09</strong>
                  <span>core skills</span>
                </div>
                <div>
                  <strong>1:1</strong>
                  <span>fair swaps</span>
                </div>
                <div className="board-zero">
                  <strong>0</strong>
                  <span>DZD exchanged</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container final-cta-inner">
            <span className="final-mark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <p className="eyebrow">The exchange is open</p>
            <h2>
              Your next skill is
              <br />
              a <em>swap away.</em>
            </h2>
            <p className="final-cta-copy">
              Create a profile in under two minutes. Find a reciprocal match.
              Teach what you know, learn what you don't.
            </p>
            <div className="final-actions">
              <Link className="btn btn--primary btn--lg" to="/signup">
                Sign up free <ArrowUpRight size={18} />
              </Link>
              <Link className="btn btn--outline btn--lg" to="/login">
                Log in
              </Link>
            </div>
            <div className="final-demo">
              <span>No account for a presentation?</span>
              <Link to="/login?demo=1">
                Enter demo workspace <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
