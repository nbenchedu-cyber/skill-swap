import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarPlus,
  Check,
  Clock3,
  MessageSquare,
  Repeat2,
  X,
} from "lucide-react";
import { Monogram } from "./Monogram";
import {
  SWAP_STATUS_LABEL,
  formatSessionDate,
} from "../lib/constants";
import type { SwapStatus, SwapWithProfiles } from "../lib/types";

function googleCalendarUrl(swap: SwapWithProfiles) {
  const start = new Date(swap.proposed_time);
  const end = new Date(start.getTime() + swap.duration_minutes * 60 * 1000);
  const stamp = (date: Date) =>
    date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `SkillSwap · ${swap.topic}`,
    dates: `${stamp(start)}/${stamp(end)}`,
    details: `Peer skill exchange on SkillSwap. ${swap.skill}. No money changes hands.`,
    location: "ESC Koléa campus",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function SwapCard({
  swap,
  meId,
  onStatus,
  busy,
}: {
  swap: SwapWithProfiles;
  meId: string;
  onStatus: (id: string, status: SwapStatus) => void;
  busy: boolean;
}) {
  const incoming = swap.receiver_id === meId;
  const counterpart = incoming ? swap.sender : swap.receiver;
  const status = swap.status;

  return (
    <article className={`swap-card swap-card--${status}`}>
      <header className="swap-card-head">
        <div className="swap-person">
          <Monogram name={counterpart.full_name} size="sm" tone={incoming ? "navy" : "cobalt"} />
          <div>
            <strong>{counterpart.full_name}</strong>
            <span>
              {counterpart.level} · {counterpart.school}
            </span>
          </div>
        </div>
        <div className="swap-card-tags">
          <span className={`direction-tag ${incoming ? "is-in" : "is-out"}`}>
            {incoming ? <ArrowDownLeft size={12} /> : <ArrowUpRight size={12} />}
            {incoming ? "Incoming" : "Outgoing"}
          </span>
          <span className={`status-pill status-pill--${status}`}>
            <i /> {SWAP_STATUS_LABEL[status]}
          </span>
        </div>
      </header>

      <div className="swap-card-content">
        <span className="swap-card-kicker">
          <Repeat2 size={13} />
          {swap.skill}
        </span>
        <h3>{swap.topic}</h3>
        <div className="swap-meta">
          <span>
            <Clock3 size={14} />
            {formatSessionDate(swap.proposed_time)}
          </span>
          <span>{swap.duration_minutes} min</span>
        </div>
        {swap.message && (
          <div className="swap-message">
            <MessageSquare size={14} />
            <p>{swap.message}</p>
          </div>
        )}
      </div>

      <footer className="swap-card-foot">
        {status === "pending" && incoming && (
          <div className="swap-actions">
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => onStatus(swap.id, "declined")}
              disabled={busy}
            >
              <X size={14} /> Decline
            </button>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => onStatus(swap.id, "accepted")}
              disabled={busy}
            >
              {busy ? "Updating..." : "Accept swap"} <Check size={14} />
            </button>
          </div>
        )}
        {status === "pending" && !incoming && (
          <>
            <span className="swap-waiting">
              <span className="waiting-dot" /> Awaiting their response
            </span>
            <button
              type="button"
              className="text-button"
              onClick={() => onStatus(swap.id, "cancelled")}
              disabled={busy}
            >
              Cancel request
            </button>
          </>
        )}
        {status === "accepted" && (
          <>
            <span className="swap-confirmed">
              <Check size={14} /> Session confirmed — coordinate on campus
            </span>
            <a
              className="btn btn--outline btn--sm"
              href={googleCalendarUrl(swap)}
              target="_blank"
              rel="noreferrer"
            >
              Add to calendar <CalendarPlus size={14} />
            </a>
          </>
        )}
        {(status === "declined" || status === "cancelled") && (
          <span className="swap-closed">
            This request is closed. Explore other matches to keep the exchange going.
          </span>
        )}
      </footer>
    </article>
  );
}
