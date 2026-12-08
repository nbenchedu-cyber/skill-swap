import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        window.setTimeout(
          () => target.scrollIntoView({ behavior: "smooth", block: "start" }),
          60
        );
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}
