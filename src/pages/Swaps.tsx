import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Inbox,
  RefreshCw,
  Repeat2,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import { SwapCard } from "../components/SwapCard";
import { fetchSwaps, setSwapStatus } from "../lib/data";
import type { SwapStatus, SwapWithProfiles } from "../lib/types";

export default function Swaps() {
  const { profile } = useAuth();
  const { toast } = useToast();
  const [swaps, setSwaps] = useState<SwapWithProfiles[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState("");

  const load = useCallback(
    async (showSpinner = true) => {
      if (!profile) return;
      if (showSpinner) setLoading(true);
      else setRefreshing(true);
      setError("");
      try {
        setSwaps(await fetchSwaps(profile));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load your swaps.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [profile]
  );

  useEffect(() => {
    load();
  }, [load]);

  const incoming = useMemo(
    () => swaps.filter((swap) => swap.receiver_id === profile?.id),
    [swaps, profile?.id]
  );
  const outgoing = useMemo(
    () => swaps.filter((swap) => swap.sender_id === profile?.id),
    [swaps, profile?.id]
  );

  if (!profile) return null;

  const pendingIncoming = incoming.filter((swap) => swap.status === "pending").length;
  const pendingOutgoing = outgoing.filter((swap) => swap.status === "pending").length;
  const confirmed = swaps.filter((swap) => swap.status === "accepted").length;

  const handleStatus = async (id: string, status: SwapStatus) => {
    setBusyId(id);
    try {
      await setSwapStatus(id, status);
      setSwaps((current) =>
        current.map((swap) =>
          swap.id === id
            ? { ...swap, status, updated_at: new Date().toISOString() }
            : swap
        )
      );
      if (status === "accepted") toast("Swap accepted. Time to learn something.");
      else if (status === "declined") toast("Request declined.", "info");
      else if (status === "cancelled") toast("Request cancelled.", "info");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Could not update the request.", "error");
    } finally {
      setBusyId("");
    }
  };

  return (
    <div className="dash-page swaps-page">
      <header className="page-head">
        <div>
          <p className="eyebrow">
            <span className="section-num">02</span> Exchange desk
          </p>
          <h1>
            My swaps<span className="heading-dot">.</span>
          </h1>
          <p className="page-lede">
            Every proposal, acceptance and confirmed session — in one honest
            record of the trade.
          </p>
        </div>
        <div className="page-head-actions">
          <button
            type="button"
            className="icon-button icon-button--bordered"
            onClick={() => load(false)}
            disabled={refreshing}
            aria-label="Refresh swaps"
            title="Refresh swaps"
          >
            <RefreshCw size={17} className={refreshing ? "spin" : ""} />
          </button>
          <Link className="btn btn--primary btn--sm" to="/dashboard">
            Find a match <ArrowUpRight size={14} />
          </Link>
        </div>
      </header>

      <section className="swap-overview" aria-label="Swap summary">
        <div className="swap-stat">
          <span className="swap-stat-icon">
            <Inbox size={17} />
          </span>
          <div>
            <strong>{String(pendingIncoming).padStart(2, "0")}</strong>
            <span>Awaiting your reply</span>
          </div>
        </div>
        <div className="swap-stat">
          <span className="swap-stat-icon">
            <Send size={17} />
          </span>
          <div>
            <strong>{String(pendingOutgoing).padStart(2, "0")}</strong>
            <span>Waiting on a match</span>
          </div>
        </div>
        <div className="swap-stat swap-stat--cobalt">
          <span className="swap-stat-icon">
            <CheckCircle2 size={17} />
          </span>
          <div>
            <strong>{String(confirmed).padStart(2, "0")}</strong>
            <span>Sessions confirmed</span>
          </div>
        </div>
        <div className="swap-stat swap-stat--rule">
          <Repeat2 size={18} />
          <p>
            A swap is a promise of time, not a transaction. Show up ready to
            trade.
          </p>
        </div>
      </section>

      {loading ? (
        <div className="swap-loading">
          <span className="loader-mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          Loading your exchange desk
        </div>
      ) : error ? (
        <div className="state-card state-card--error">
          <Inbox size={28} strokeWidth={1.5} />
          <h3>We couldn't load your swaps.</h3>
          <p>{error}</p>
          <button className="btn btn--primary btn--sm" onClick={() => load()}>
            Try again <RefreshCw size={14} />
          </button>
        </div>
      ) : swaps.length === 0 ? (
        <div className="state-card state-card--large">
          <span className="state-icon">
            <Repeat2 size={26} strokeWidth={1.5} />
          </span>
          <h3>Your exchange desk is empty.</h3>
          <p>
            Browse reciprocal matches and propose your first session. It starts
            with one topic and one time slot.
          </p>
          <Link className="btn btn--primary" to="/dashboard">
            Browse matches <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <div className="swap-columns">
          <section className="swap-column">
            <div className="swap-column-head">
              <div>
                <span className="swap-column-icon">
                  <ArrowDownLeft size={16} />
                </span>
                <div>
                  <h2>Incoming requests</h2>
                  <p>Students who want to trade with you.</p>
                </div>
              </div>
              <span className="group-count">{incoming.length}</span>
            </div>
            <div className="swap-list">
              {incoming.length > 0 ? (
                incoming.map((swap) => (
                  <SwapCard
                    key={swap.id}
                    swap={swap}
                    meId={profile.id}
                    onStatus={handleStatus}
                    busy={busyId === swap.id}
                  />
                ))
              ) : (
                <div className="inline-empty">
                  <Clock3 size={19} />
                  <p>No incoming requests yet. Your profile is live and visible.</p>
                </div>
              )}
            </div>
          </section>

          <section className="swap-column">
            <div className="swap-column-head">
              <div>
                <span className="swap-column-icon">
                  <ArrowUpRight size={16} />
                </span>
                <div>
                  <h2>Outgoing requests</h2>
                  <p>Proposals you have sent into the exchange.</p>
                </div>
              </div>
              <span className="group-count">{outgoing.length}</span>
            </div>
            <div className="swap-list">
              {outgoing.length > 0 ? (
                outgoing.map((swap) => (
                  <SwapCard
                    key={swap.id}
                    swap={swap}
                    meId={profile.id}
                    onStatus={handleStatus}
                    busy={busyId === swap.id}
                  />
                ))
              ) : (
                <div className="inline-empty">
                  <Send size={19} />
                  <p>
                    You haven't proposed a swap yet.{" "}
                    <Link to="/dashboard">Find a reciprocal match.</Link>
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      <div className="dashboard-callout">
        <div>
          <span className="callout-mark">01</span>
          <div>
            <h3>How a swap moves</h3>
            <p>
              Pending → accepted → session. Declining is fine; a no is simply
              space for a better match.
            </p>
          </div>
        </div>
        <span className="callout-status">
          <i /> Live status sync
        </span>
      </div>
    </div>
  );
}
