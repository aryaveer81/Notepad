import { useEffect, useState } from "react";
import { RATE_LIMIT_EVENT } from "../lib/api";

const RateLimitExceeded = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showNotice = () => setVisible(true);
    window.addEventListener(RATE_LIMIT_EVENT, showNotice);
    return () => window.removeEventListener(RATE_LIMIT_EVENT, showNotice);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="alert"
      className="alert alert-warning fixed right-4 top-4 z-50 max-w-md shadow-lg"
    >
      <span>Too many requests. Please wait until the limit resets before trying again.</span>
      <button
        type="button"
        className="btn btn-ghost btn-sm"
        onClick={() => setVisible(false)}
        aria-label="Dismiss rate limit notice"
      >
        Dismiss
      </button>
    </div>
  );
};

export default RateLimitExceeded;
