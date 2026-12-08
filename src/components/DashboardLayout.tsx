import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeftRight,
  Bell,
  LogOut,
  Menu,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Brand } from "./Brand";
import { Monogram } from "./Monogram";
import { useToast } from "./Toast";
import { useAuth } from "../context/AuthContext";
import { firstName } from "../lib/constants";

const navItems = [
  { to: "/dashboard", label: "Matches", icon: Sparkles, end: true },
  { to: "/dashboard/swaps", label: "My swaps", icon: ArrowLeftRight },
  { to: "/dashboard/profile", label: "My profile", icon: UserRound },
];

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function DashboardLayout() {
  const { profile, demo, logout } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const today = useMemo(
    () =>
      new Intl.DateTimeFormat("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }).format(new Date()),
    []
  );

  if (!profile) return null;

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="dash-shell">
      <aside className={`dash-sidebar ${mobileOpen ? "is-open" : ""}`}>
        <div className="dash-sidebar-head">
          <Brand to="/dashboard" />
          <button
            type="button"
            className="icon-button dash-sidebar-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="sidebar-space">
          <span className="sidebar-label">Workspace</span>
          <nav className="dash-nav" aria-label="Workspace navigation">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `dash-nav-item ${isActive ? "is-active" : ""}`
                }
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{label}</span>
                <i className="nav-active-dot" />
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-space sidebar-space--secondary">
          <span className="sidebar-label">The rule</span>
          <div className="sidebar-rule-card">
            <span className="sidebar-rule-icon">
              <ArrowLeftRight size={15} />
            </span>
            <p>Teach something. Learn something. Keep money out of it.</p>
            <span>SkillSwap / 01</span>
          </div>
        </div>

        <div className="sidebar-user">
          <Link to="/dashboard/profile" className="sidebar-user-main">
            <Monogram name={profile.full_name} size="sm" tone="navy" />
            <span>
              <strong>{profile.full_name}</strong>
              <small>
                {profile.level} · {profile.school}
              </small>
            </span>
          </Link>
          <button
            type="button"
            className="icon-button icon-button--tiny"
            onClick={handleLogout}
            aria-label="Log out"
            title="Log out"
          >
            <LogOut size={15} />
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <button
          className="sidebar-scrim"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div className="dash-main">
        <header className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              type="button"
              className="icon-button dash-menu-button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <div className="dash-greeting">
              <span>{today}</span>
              <strong>
                {greeting()}, {firstName(profile.full_name)}.
              </strong>
            </div>
          </div>
          <div className="dash-topbar-actions">
            <span className={`workspace-pill ${demo ? "is-demo" : ""}`}>
              <i /> {demo ? "Demo workspace" : "Live workspace"}
            </span>
            <button
              type="button"
              className="icon-button topbar-bell"
              aria-label="Notifications"
              onClick={() =>
                toast(
                  "You're all caught up. New swap requests will appear in My swaps.",
                  "info"
                )
              }
            >
              <Bell size={18} strokeWidth={1.8} />
              <span className="notification-dot" />
            </button>
            <Link to="/dashboard/profile" className="topbar-avatar" aria-label="Open profile">
              <Monogram name={profile.full_name} size="xs" tone="navy" />
            </Link>
            <button
              type="button"
              className="icon-button topbar-logout"
              onClick={handleLogout}
              aria-label="Log out"
            >
              <LogOut size={17} />
            </button>
          </div>
        </header>

        <div className="dash-content">
          <Outlet />
        </div>

        <footer className="dash-foot">
          <span>SkillSwap / ESC Koléa</span>
          <span>Zero money. Always.</span>
        </footer>
      </div>

      <nav className="dash-mobile-nav" aria-label="Mobile workspace navigation">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => (isActive ? "is-active" : "")}
          >
            <Icon size={19} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
        <Link to="/dashboard/profile" className="dash-mobile-avatar">
          <Monogram name={profile.full_name} size="xs" tone="navy" />
        </Link>
      </nav>
    </div>
  );
}
