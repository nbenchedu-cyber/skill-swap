import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Repeat2,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Modal } from "./Modal";
import { Monogram } from "./Monogram";
import { useAuth } from "../context/AuthContext";
import { useToast } from "./Toast";
import { createSwap } from "../lib/data";
import type { Match } from "../lib/types";

function localDateInput(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function defaultSlot(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(18, 0, 0, 0);
  return localDateInput(date);
}

export function RequestSwapModal({
  match,
  open,
  onClose,
  onCreated,
}: {
  match: Match | null;
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}) {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [topic, setTopic] = useState("");
  const [skill, setSkill] = useState("");
  const [sessionTime, setSessionTime] = useState(defaultSlot);
  const [duration, setDuration] = useState(60);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const minTime = useMemo(() => localDateInput(new Date()), []);

  useEffect(() => {
    if (!open || !match || !profile) return;
    setTopic("");
    setMessage("");
    setError("");
    setSessionTime(defaultSlot());
    setDuration(60);
    setSkill(match.youCanTeach[0] ?? profile.offered_skills[0] ?? "");
  }, [open, match, profile]);

  if (!match || !profile) return null;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (topic.trim().length < 4) {
      setError("Give the session a clear topic.");
      return;
    }
    if (!skill) {
      setError("Choose the skill you will teach or share.");
      return;
    }
    if (!sessionTime) {
      setError("Choose a proposed time slot.");
      return;
    }
    const date = new Date(sessionTime);
    if (Number.isNaN(date.getTime()) || date.getTime() <= Date.now()) {
      setError("Pick a time in the future.");
      return;
    }

    setSubmitting(true);
    try {
      await createSwap(profile, match.profile.id, {
        topic: topic.trim(),
        skill,
        proposed_time: date.toISOString(),
        duration_minutes: duration,
        message: message.trim(),
      });
      toast(`Swap request sent to ${match.profile.full_name.split(" ")[0]}.`);
      onCreated();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send the request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Propose a swap"
      title="Start a fair exchange"
      size="lg"
    >
      <div className="swap-modal-match">
        <div className="swap-modal-person">
          <Monogram name={match.profile.full_name} size="sm" tone="navy" />
          <div>
            <strong>{match.profile.full_name}</strong>
            <span>
              {match.profile.level} · {match.profile.school}
            </span>
          </div>
        </div>
        <div className="swap-modal-trade">
          <span>
            You share <strong>{skill || "a skill"}</strong>
          </span>
          <span className="swap-modal-arrow">
            <Repeat2 size={14} />
          </span>
          <span>
            They share{" "}
            <strong>{match.theyCanTeach[0] ?? "their expertise"}</strong>
          </span>
        </div>
        {match.reciprocal && <span className="badge badge--cobalt">Reciprocal match</span>}
      </div>

      <form className="swap-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field-label">Session topic</span>
          <input
            type="text"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="e.g. Excel pivot tables for financial reporting"
            maxLength={120}
            autoFocus
          />
          <span className="field-hint">
            Be specific enough that both of you know what to prepare.
          </span>
        </label>

        <div className="form-row">
          <label className="field">
            <span className="field-label">Skill you will share</span>
            <select value={skill} onChange={(event) => setSkill(event.target.value)}>
              {profile.offered_skills.map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span className="field-label">Duration</span>
            <select
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
            >
              <option value={30}>30 minutes</option>
              <option value={60}>60 minutes</option>
              <option value={90}>90 minutes</option>
            </select>
          </label>
        </div>

        <label className="field">
          <span className="field-label">Proposed time slot</span>
          <span className="input-wrap input-wrap--icon">
            <CalendarDays size={16} />
            <input
              type="datetime-local"
              value={sessionTime}
              min={minTime}
              onChange={(event) => setSessionTime(event.target.value)}
            />
          </span>
          <span className="field-hint">
            Your match can accept the request; the exact meeting point can be
            confirmed on campus.
          </span>
        </label>

        <label className="field">
          <span className="field-label">
            Note <span className="field-optional">Optional</span>
          </span>
          <textarea
            rows={3}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={280}
            placeholder="What should they bring? What will you cover? Any useful context?"
          />
        </label>

        {error && <div className="form-error">{error}</div>}

        <div className="swap-modal-note">
          <ShieldCheck size={16} />
          <span>No money changes hands. This is a peer-to-peer exchange.</span>
        </div>

        <div className="swap-modal-actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? (
              "Sending request..."
            ) : (
              <>
                Send swap request <Send size={15} />
              </>
            )}
          </button>
        </div>
      </form>

      <div className="swap-modal-tip">
        <Clock3 size={15} />
        <span>
          Allow a day or two for a reply. Requests appear as{" "}
          <strong>Pending</strong> until your match accepts.
        </span>
        <ArrowRight size={14} />
      </div>
    </Modal>
  );
}
