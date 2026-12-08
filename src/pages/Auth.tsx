import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  Play,
  Repeat2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Brand } from "../components/Brand";
import { Monogram } from "../components/Monogram";
import { SkillPicker } from "../components/SkillPicker";
import { useAuth } from "../context/AuthContext";
import { DEFAULT_SCHOOL, LEVELS } from "../lib/constants";
import type { StudyLevel } from "../lib/types";

type Mode = "login" | "signup";

interface FormState {
  full_name: string;
  email: string;
  password: string;
  school: string;
  level: StudyLevel;
  bio: string;
  availability: string;
  offered_skills: string[];
  needed_skills: string[];
}

const initialForm: FormState = {
  full_name: "",
  email: "",
  password: "",
  school: DEFAULT_SCHOOL,
  level: "L3",
  bio: "",
  availability: "",
  offered_skills: [],
  needed_skills: [],
};

function AuthAside({ mode }: { mode: Mode }) {
  return (
    <aside className="auth-aside">
      <div className="auth-aside-top">
        <Brand />
        <span className="auth-aside-label">ESC KOLÉA · 2026</span>
      </div>

      <div className="auth-aside-main">
        <p className="eyebrow eyebrow--light">
          <span className="section-num">↔</span>
          The student exchange
        </p>
        <h2>
          {mode === "signup" ? (
            <>
              Trade what
              <br />
              you know.
              <br />
              <em>Learn the rest.</em>
            </>
          ) : (
            <>
              Good to see
              <br />
              you back at
              <br />
              <em>the exchange.</em>
            </>
          )}
        </h2>
        <p className="auth-aside-copy">
          A peer-to-peer barter network for business students. Your knowledge is
          the currency — and it never leaves the campus.
        </p>

        <div className="auth-art" aria-hidden="true">
          <div className="auth-art-head">
            <span>RECIPROCAL / 001</span>
            <span className="auth-art-live">
              <i /> Verified trade
            </span>
          </div>
          <div className="auth-art-body">
            <div className="auth-art-person">
              <Monogram name="Yasmine Amrani" size="sm" tone="navy" />
              <span className="auth-art-role">Teaches</span>
              <strong>Financial Accounting</strong>
              <span className="auth-art-needs">Needs Excel</span>
            </div>
            <div className="auth-art-axis">
              <span className="auth-art-line" />
              <span className="auth-art-badge">
                <Repeat2 size={14} />
              </span>
              <span className="auth-art-line" />
            </div>
            <div className="auth-art-person">
              <Monogram name="Amine Khelifi" size="sm" tone="cobalt" />
              <span className="auth-art-role">Teaches</span>
              <strong>Excel &amp; Data</strong>
              <span className="auth-art-needs">Needs Accounting</span>
            </div>
          </div>
          <div className="auth-art-foot">
            <span>0 DZD</span>
            <span>1 fair swap</span>
          </div>
        </div>
      </div>

      <div className="auth-aside-foot">
        <p>“The best way to master a subject is to teach it to someone else.”</p>
        <span>SkillSwap principle / 01</span>
      </div>
    </aside>
  );
}

export default function Auth({ mode }: { mode: Mode }) {
  const {
    signIn,
    signUp,
    demoLogin,
    user,
    loading,
    demo,
    configured,
    demoEmail,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const wantsDemo = searchParams.get("demo") === "1";
  const [form, setForm] = useState<FormState>(initialForm);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [demoStarting, setDemoStarting] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(false);

  const from = useMemo(() => {
    const state = location.state as { from?: string } | null;
    return state?.from && state.from.startsWith("/") ? state.from : "/dashboard";
  }, [location.state]);

  useEffect(() => {
    if (!loading && user) navigate(from, { replace: true });
  }, [loading, user, from, navigate]);

  useEffect(() => {
    if (!wantsDemo || loading || user) return;
    let cancelled = false;
    setDemoStarting(true);
    demoLogin()
      .then(() => {
        if (!cancelled) navigate("/dashboard", { replace: true });
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setDemoStarting(false);
      });
    return () => {
      cancelled = true;
    };
  }, [wantsDemo, loading, user, demoLogin, navigate]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!loginEmail.trim() || !loginPassword) {
      setError("Enter your email and password to continue.");
      return;
    }
    setSubmitting(true);
    try {
      await signIn(loginEmail.trim(), loginPassword);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not log you in.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemo = async () => {
    setError("");
    setDemoStarting(true);
    try {
      await demoLogin();
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start the demo.");
    } finally {
      setDemoStarting(false);
    }
  };

  const validateStep = () => {
    setError("");
    if (step === 0) {
      if (!form.full_name.trim()) return "Add your full name.";
      if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Add a valid email address.";
      if (form.password.length < 6) return "Use a password of at least 6 characters.";
    }
    if (step === 1) {
      if (!form.school.trim()) return "Add your university or school.";
      if (!form.bio.trim()) return "Write a short bio so students know how you teach.";
    }
    return "";
  };

  const nextStep = () => {
    const validation = validateStep();
    if (validation) {
      setError(validation);
      return;
    }
    setStep((current) => Math.min(2, current + 1));
  };

  const handleSignup = async (event: React.FormEvent) => {
    event.preventDefault();
    if (step < 2) {
      nextStep();
      return;
    }
    if (form.offered_skills.length === 0) {
      setError("Choose at least one skill you can offer.");
      return;
    }
    if (form.needed_skills.length === 0) {
      setError("Choose at least one skill you want to learn.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const result = await signUp(form);
      if (result.needsConfirmation) {
        setConfirmationSent(true);
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create your account.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || demoStarting) {
    return (
      <div className="auth-loading">
        <span className="loader-mark" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>{demoStarting ? "Opening the demo workspace" : "Loading your profile"}</span>
      </div>
    );
  }

  if (confirmationSent) {
    return (
      <div className="auth-confirm">
        <Brand to="/" />
        <div className="confirm-card">
          <span className="confirm-icon">
            <Mail size={26} strokeWidth={1.6} />
          </span>
          <p className="eyebrow">One last step</p>
          <h1>Check your inbox.</h1>
          <p>
            We sent a confirmation link to <strong>{form.email}</strong>. Confirm
            your email, then log in to enter the exchange.
          </p>
          <Link className="btn btn--primary" to="/login">
            Go to log in <ArrowRight size={17} />
          </Link>
          <span className="confirm-note">
            Setting up for a demo? Email confirmation can be disabled in
            Supabase Auth settings.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-shell">
      <AuthAside mode={mode} />
      <main className="auth-main">
        <div className="auth-mobile-top">
          <Brand />
          <Link to="/" className="text-link">
            Back home
          </Link>
        </div>

        <div className="auth-form-wrap">
          {!configured && (
            <div className="config-note">
              <ShieldCheck size={16} />
              <p>
                <strong>Demo mode is active.</strong> Supabase keys are not
                connected, so use the demo login below.
              </p>
            </div>
          )}

          {mode === "login" ? (
            <>
              <div className="auth-title">
                <p className="eyebrow">
                  <span className="section-num">01</span> Student access
                </p>
                <h1>Log in to swap.</h1>
                <p>
                  Pick up your matches, requests and confirmed sessions. New
                  here?{" "}
                  <Link className="inline-link" to="/signup">
                    Create a profile
                  </Link>
                  .
                </p>
              </div>

              <form className="auth-form" onSubmit={handleLogin}>
                <label className="field">
                  <span className="field-label">Email</span>
                  <span className="input-wrap">
                    <Mail size={16} />
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(event) => {
                        setLoginEmail(event.target.value);
                        setError("");
                      }}
                      placeholder="you@university.dz"
                      autoComplete="email"
                    />
                  </span>
                </label>
                <label className="field">
                  <span className="field-label">Password</span>
                  <span className="input-wrap">
                    <LockKeyhole size={16} />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(event) => {
                        setLoginPassword(event.target.value);
                        setError("");
                      }}
                      placeholder="At least 6 characters"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="input-action"
                      onClick={() => setShowPassword((current) => !current)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </span>
                </label>

                {error && <div className="form-error">{error}</div>}

                <button
                  className="btn btn--primary btn--block btn--lg"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Logging in..." : "Log in"}
                  {!submitting && <ArrowRight size={17} />}
                </button>
              </form>

              <div className="auth-divider">
                <span />
                <b>or</b>
                <span />
              </div>

              <div className="demo-card">
                <div className="demo-card-head">
                  <span className="demo-icon">
                    <Play size={16} />
                  </span>
                  <div>
                    <strong>Presentation mode</strong>
                    <span>Loaded with profiles, matches and swaps.</span>
                  </div>
                  {demo && <span className="demo-active">Active</span>}
                </div>
                <button
                  type="button"
                  className="btn btn--dark btn--block"
                  onClick={handleDemo}
                  disabled={demoStarting}
                >
                  {demoStarting ? "Opening demo..." : "Demo login"}
                  <ArrowUpRight size={16} />
                </button>
                <span className="demo-hint">
                  One click · {demoEmail} · No email required
                </span>
              </div>

              <p className="auth-switch">
                Don't have an account?{" "}
                <Link className="inline-link" to="/signup">
                  Create your student profile <ArrowRight size={13} />
                </Link>
              </p>
            </>
          ) : (
            <>
              <div className="auth-title auth-title--signup">
                <div className="auth-title-row">
                  <p className="eyebrow">
                    <span className="section-num">01</span> Join the exchange
                  </p>
                  <span className="auth-step-count">Step {step + 1} of 3</span>
                </div>
                <h1>
                  {step === 0 && "Create your profile."}
                  {step === 1 && "Tell us about your studies."}
                  {step === 2 && "Set your exchange."}
                </h1>
                <p>
                  {step === 0 &&
                    "Start with the basics. Your profile stays student-only and money-free."}
                  {step === 1 &&
                    "This helps us place you in the right cohort and explain how you like to learn."}
                  {step === 2 &&
                    "Choose at least one skill to offer and one you need. This is the heart of your match."}
                </p>
              </div>

              <div className="step-progress" aria-label={`Step ${step + 1} of 3`}>
                {["Account", "Studies", "Exchange"].map((label, index) => (
                  <div
                    className={`step-progress-item ${index <= step ? "is-active" : ""} ${
                      index === step ? "is-current" : ""
                    }`}
                    key={label}
                  >
                    <span className="step-progress-number">
                      {index < step ? "✓" : `0${index + 1}`}
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              <form className="auth-form" onSubmit={handleSignup}>
                {step === 0 && (
                  <div className="form-step" key="step-0">
                    <label className="field">
                      <span className="field-label">Full name</span>
                      <input
                        type="text"
                        value={form.full_name}
                        onChange={(event) => update("full_name", event.target.value)}
                        placeholder="e.g. Yasmine Amrani"
                        autoComplete="name"
                        autoFocus
                      />
                    </label>
                    <label className="field">
                      <span className="field-label">Email</span>
                      <span className="input-wrap">
                        <Mail size={16} />
                        <input
                          type="email"
                          value={form.email}
                          onChange={(event) => update("email", event.target.value)}
                          placeholder="you@university.dz"
                          autoComplete="email"
                        />
                      </span>
                    </label>
                    <label className="field">
                      <span className="field-label">Password</span>
                      <span className="input-wrap">
                        <LockKeyhole size={16} />
                        <input
                          type={showPassword ? "text" : "password"}
                          value={form.password}
                          onChange={(event) => update("password", event.target.value)}
                          placeholder="At least 6 characters"
                          autoComplete="new-password"
                        />
                        <button
                          type="button"
                          className="input-action"
                          onClick={() => setShowPassword((current) => !current)}
                          aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </span>
                    </label>
                  </div>
                )}

                {step === 1 && (
                  <div className="form-step" key="step-1">
                    <label className="field">
                      <span className="field-label">University / School</span>
                      <span className="input-wrap">
                        <GraduationCap size={16} />
                        <input
                          type="text"
                          value={form.school}
                          onChange={(event) => update("school", event.target.value)}
                          placeholder="ESC Koléa"
                        />
                      </span>
                      <span className="field-hint">
                        Defaults to ESC Koléa for the campus exchange.
                      </span>
                    </label>
                    <div className="field">
                      <span className="field-label">Study level / year</span>
                      <div className="level-picker" role="group" aria-label="Study level">
                        {LEVELS.map((level) => (
                          <button
                            type="button"
                            key={level}
                            className={form.level === level ? "is-selected" : ""}
                            onClick={() => update("level", level)}
                            aria-pressed={form.level === level}
                          >
                            {level}
                          </button>
                        ))}
                      </div>
                    </div>
                    <label className="field">
                      <span className="field-label-row">
                        <span className="field-label">Short bio</span>
                        <span className="field-count">{form.bio.length} / 240</span>
                      </span>
                      <textarea
                        rows={4}
                        maxLength={240}
                        value={form.bio}
                        onChange={(event) => update("bio", event.target.value)}
                        placeholder="How do you teach, and what are you working towards? Keep it human."
                      />
                    </label>
                    <label className="field">
                      <span className="field-label">Availability</span>
                      <input
                        type="text"
                        value={form.availability}
                        onChange={(event) => update("availability", event.target.value)}
                        placeholder="e.g. Weekdays after 17:00 · Saturday mornings"
                      />
                    </label>
                  </div>
                )}

                {step === 2 && (
                  <div className="form-step" key="step-2">
                    <div className="signup-preview">
                      <Monogram
                        name={form.full_name || "New Student"}
                        size="sm"
                        tone="navy"
                      />
                      <div>
                        <strong>{form.full_name || "Your name"}</strong>
                        <span>
                          {form.level} · {form.school || DEFAULT_SCHOOL}
                        </span>
                      </div>
                      <span className="preview-edit" onClick={() => setStep(1)}>
                        Edit
                      </span>
                    </div>
                    <SkillPicker
                      label="Skills I can offer"
                      hint="The module or craft you could confidently explain to another student."
                      selected={form.offered_skills}
                      onChange={(next) => update("offered_skills", next)}
                    />
                    <SkillPicker
                      label="Skills I need"
                      hint="What you want to get unstuck on this semester."
                      selected={form.needed_skills}
                      onChange={(next) => update("needed_skills", next)}
                      tone="navy"
                    />
                  </div>
                )}

                {error && <div className="form-error">{error}</div>}

                <div className="auth-form-actions">
                  {step > 0 ? (
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={() => {
                        setError("");
                        setStep((current) => Math.max(0, current - 1));
                      }}
                    >
                      <ArrowLeft size={16} /> Back
                    </button>
                  ) : (
                    <span />
                  )}
                  {step < 2 ? (
                    <button
                      type="button"
                      className="btn btn--primary"
                      onClick={nextStep}
                    >
                      Continue <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button
                      className="btn btn--primary"
                      type="submit"
                      disabled={submitting}
                    >
                      {submitting ? "Creating profile..." : "Create my profile"}
                      {!submitting && <ArrowUpRight size={17} />}
                    </button>
                  )}
                </div>
              </form>

              {step === 0 && (
                <>
                  <div className="auth-divider">
                    <span />
                    <b>or</b>
                    <span />
                  </div>
                  <div className="demo-card demo-card--compact">
                    <div className="demo-card-head">
                      <span className="demo-icon">
                        <Sparkles size={16} />
                      </span>
                      <div>
                        <strong>Just exploring?</strong>
                        <span>Open the demo with a ready-made student profile.</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn--outline btn--block"
                      onClick={handleDemo}
                      disabled={demoStarting}
                    >
                      {demoStarting ? "Opening demo..." : "Demo login"}
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </>
              )}

              <p className="auth-switch">
                Already have a profile?{" "}
                <Link className="inline-link" to="/login">
                  Log in <ArrowRight size={13} />
                </Link>
              </p>
            </>
          )}

          <div className="auth-legal">
            <ShieldCheck size={14} />
            <span>
              Student-only spaces. No payment details, ever. Skills are traded
              one fair swap at a time.
            </span>
          </div>
        </div>

        <div className="auth-main-foot">
          <span>© {new Date().getFullYear()} SkillSwap</span>
          <Link to="/">Back to home ↗</Link>
        </div>
      </main>
    </div>
  );
}
