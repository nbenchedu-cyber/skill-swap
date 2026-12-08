import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Loader } from "./Loader";
import { Brand } from "./Brand";

export function ProtectedRoute() {
  const { user, profile, loading, logout, refreshProfile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) return <Loader />;
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (!profile) {
    return (
      <div className="profile-load-error">
        <Brand />
        <div>
          <span className="not-found-code">PROFILE / NOT LOADED</span>
          <h1>We couldn't find your exchange card.</h1>
          <p>
            This usually means the database setup has not finished yet. Try
            loading your profile again, or log out and back in.
          </p>
          <div className="profile-load-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => refreshProfile()}
            >
              Try again <RefreshCw size={15} />
            </button>
            <button
              type="button"
              className="btn btn--outline"
              onClick={async () => {
                await logout();
                navigate("/");
              }}
            >
              <ArrowLeft size={15} /> Back home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <Outlet />;
}
