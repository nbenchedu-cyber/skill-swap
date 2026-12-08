import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  Mail,
  Repeat2,
  Save,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import { Monogram } from "../components/Monogram";
import { SkillPicker } from "../components/SkillPicker";
import { LEVELS, SKILL_META } from "../lib/constants";
import type { ProfileInput, StudyLevel } from "../lib/types";

export default function Profile() {
  const { profile, user, demo, updateProfile } = useAuth();
  const { toast } = useToast();
  const [form, setForm] = useState<ProfileInput | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!profile) return;
    setForm({
      full_name: profile.full_name,
      school: profile.school,
      level: profile.level,
      bio: profile.bio,
      availability: profile.availability,
      offered_skills: profile.offered_skills,
      needed_skills: profile.needed_skills,
    });
  }, [profile]);

  const completion = useMemo(() => {
    if (!profile) return 0;
    const checks = [
      Boolean(profile.full_name),
      Boolean(profile.bio),
      Boolean(profile.availability),
      profile.offered_skills.length > 0,
      profile.needed_skills.length > 0,
      Boolean(profile.school),
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }, [profile]);

  if (!profile || !form) return null;

  const update = <K extends keyof ProfileInput>(key: K, value: ProfileInput[K]) => {
    setForm((current) => (current ? { ...current, [key]: value } : current));
    setError("");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!form.full_name.trim()) {
      setError("Your profile needs a name.");
      return;
    }
    if (form.offered_skills.length === 0 || form.needed_skills.length === 0) {
      setError("Keep at least one offered and one needed skill.");
      return;
    }
    setSaving(true);
    try {
      await updateProfile(form);
      toast("Profile updated. Your matches will refresh.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save your profile.");
    } finally {
      setSaving(false);
    }
  };

  const memberSince = new Date(profile.created_at);
  const memberLabel = Number.isNaN(memberSince.getTime())
    ? "New member"
    : new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(
        memberSince
      );

  return (
    <div className="dash-page profile-page">
      <header className="page-head">
        <div>
          <p className="eyebrow">
            <span className="section-num">03</span> Your exchange card
          </p>
          <h1>
            My profile<span className="heading-dot">.</span>
          </h1>
          <p className="page-lede">
            This is how other students see what you bring to the exchange. Keep
            it precise, generous and honest.
          </p>
        </div>
        <div className="page-head-actions">
          <span className="profile-complete-pill">
            <i style={{ width: `${completion}%` }} />
            {completion}% complete
          </span>
          {demo && <span className="workspace-pill is-demo">Demo profile</span>}
        </div>
      </header>

      <div className="profile-layout">
        <aside className="profile-preview-wrap">
          <article className="profile-preview">
            <div className="profile-preview-banner" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="profile-preview-body">
              <Monogram
                name={profile.full_name}
                size="xl"
                tone="navy"
                className="profile-preview-monogram"
              />
              <div className="profile-preview-name">
                <div>
                  <h2>{profile.full_name}</h2>
                  <span>
                    {profile.level} · {profile.school}
                  </span>
                </div>
                <span className="profile-verified">
                  <CheckCircle2 size={13} /> Student
                </span>
              </div>

              <p className="profile-bio">
                {profile.bio || "Add a short bio so students know how you teach."}
              </p>

              <div className="profile-info-row">
                <span>
                  <GraduationCap size={15} /> {profile.level} student
                </span>
                <span>
                  <CalendarClock size={15} />
                  {profile.availability || "Availability not set"}
                </span>
              </div>

              <div className="profile-skills-block">
                <div className="profile-skill-group">
                  <span className="profile-skill-label">
                    <Sparkles size={13} /> Offers
                  </span>
                  <div className="profile-skill-list">
                    {profile.offered_skills.length ? (
                      profile.offered_skills.map((skill) => (
                        <span className="profile-skill is-offer" key={skill}>
                          <i>{SKILL_META[skill]?.code ?? "SK"}</i>
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="profile-skill-empty">No skills yet</span>
                    )}
                  </div>
                </div>
                <div className="profile-skill-group">
                  <span className="profile-skill-label">
                    <BookOpen size={13} /> Needs
                  </span>
                  <div className="profile-skill-list">
                    {profile.needed_skills.length ? (
                      profile.needed_skills.map((skill) => (
                        <span className="profile-skill is-need" key={skill}>
                          <i>{SKILL_META[skill]?.code ?? "SK"}</i>
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="profile-skill-empty">No skills yet</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="profile-preview-foot">
                <span>Member since {memberLabel}</span>
                <span className="profile-trade-mark">
                  <Repeat2 size={13} /> Open to swaps
                </span>
              </div>
            </div>
          </article>

          <div className="profile-side-card">
            <span className="sidebar-label">Profile strength</span>
            <div className="profile-strength-head">
              <strong>{completion}%</strong>
              <span>
                {completion >= 90
                  ? "Exchange ready"
                  : completion >= 60
                    ? "Nearly there"
                    : "Add a little more"}
              </span>
            </div>
            <div className="profile-strength-bar">
              <i style={{ width: `${completion}%` }} />
            </div>
            <p>
              Profiles with a bio, availability and at least two skills form
              stronger reciprocal matches.
            </p>
          </div>

          <div className="profile-account-card">
            <span className="sidebar-label">Account</span>
            <div className="profile-account-row">
              <Mail size={15} />
              <span>{user?.email ?? "Student account"}</span>
            </div>
            <div className="profile-account-row">
              <GraduationCap size={15} />
              <span>{profile.school}</span>
            </div>
            <Link className="inline-link" to="/dashboard">
              View matches <ArrowUpRight size={13} />
            </Link>
          </div>
        </aside>

        <form className="profile-form-card" onSubmit={handleSubmit}>
          <div className="profile-form-head">
            <div>
              <p className="eyebrow">Edit details</p>
              <h2>Shape your exchange card.</h2>
            </div>
            <span className="autosave-note">
              <i /> Changes are saved manually
            </span>
          </div>

          <div className="form-row">
            <label className="field">
              <span className="field-label">Full name</span>
              <input
                type="text"
                value={form.full_name}
                onChange={(event) => update("full_name", event.target.value)}
                placeholder="Your full name"
              />
            </label>
            <label className="field">
              <span className="field-label">University / School</span>
              <input
                type="text"
                value={form.school}
                onChange={(event) => update("school", event.target.value)}
              />
            </label>
          </div>

          <div className="field">
            <span className="field-label">Study level / year</span>
            <div className="level-picker" role="group" aria-label="Study level">
              {LEVELS.map((level: StudyLevel) => (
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
              placeholder="How do you teach? What are you working towards?"
            />
            <span className="field-hint">
              Specific beats polished. Mention the cases, tools or modules you
              know well.
            </span>
          </label>

          <label className="field">
            <span className="field-label">Availability</span>
            <span className="input-wrap input-wrap--plain">
              <CalendarClock size={16} />
              <input
                type="text"
                value={form.availability}
                onChange={(event) => update("availability", event.target.value)}
                placeholder="e.g. Weekdays after 17:00 · Saturday mornings"
              />
            </span>
          </label>

          <div className="profile-form-divider" />

          <SkillPicker
            label="Skills I offer"
            hint="What you can confidently teach another student."
            selected={form.offered_skills}
            onChange={(next) => update("offered_skills", next)}
          />

          <div className="profile-form-divider" />

          <SkillPicker
            label="Skills I need"
            hint="The skills you want to build this semester."
            selected={form.needed_skills}
            onChange={(next) => update("needed_skills", next)}
            tone="navy"
          />

          {error && <div className="form-error">{error}</div>}

          <div className="profile-form-actions">
            <p>
              Saving updates your profile across matching, requests and your
              public card.
            </p>
            <button type="submit" className="btn btn--primary" disabled={saving}>
              {saving ? (
                "Saving..."
              ) : (
                <>
                  Save changes <Save size={15} />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
