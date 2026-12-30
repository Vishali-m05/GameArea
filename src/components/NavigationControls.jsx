
import { useCallback, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const HOME_PATH = "/";
const EDGE_ZONE = 28;
const SWIPE_DISTANCE = 85;
const MAX_VERTICAL_DRIFT = 70;

export default function NavigationControls() {
  const navigate = useNavigate();
  const location = useLocation();
  const touchStart = useRef(null);

  const isHome = location.pathname === HOME_PATH;

  const goBack = useCallback(() => {
    const historyIndex = window.history.state?.idx;

    if (typeof historyIndex === "number" && historyIndex > 0) {
      navigate(-1);
    } else {
      navigate(HOME_PATH, { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    if (isHome) return;

    const onTouchStart = (event) => {
      if (event.touches.length !== 1) {
        touchStart.current = null;
        return;
      }

      const touch = event.touches[0];

      const fromLeftEdge = touch.clientX <= EDGE_ZONE;
      const fromRightEdge =
        touch.clientX >= window.innerWidth - EDGE_ZONE;

      touchStart.current =
        fromLeftEdge || fromRightEdge
          ? {
              x: touch.clientX,
              y: touch.clientY,
              edge: fromLeftEdge ? "left" : "right"
            }
          : null;
    };

    const onTouchEnd = (event) => {
      if (!touchStart.current || event.changedTouches.length !== 1) {
        return;
      }

      const start = touchStart.current;
      const touch = event.changedTouches[0];

      const deltaX = touch.clientX - start.x;
      const deltaY = Math.abs(touch.clientY - start.y);

      const swipedBack =
        start.edge === "left"
          ? deltaX >= SWIPE_DISTANCE
          : deltaX <= -SWIPE_DISTANCE;

      if (swipedBack && deltaY <= MAX_VERTICAL_DRIFT) {
        goBack();
      }

      touchStart.current = null;
    };

    const onTouchCancel = () => {
      touchStart.current = null;
    };

    window.addEventListener("touchstart", onTouchStart, {
      passive: true
    });

    window.addEventListener("touchend", onTouchEnd, {
      passive: true
    });

    window.addEventListener("touchcancel", onTouchCancel, {
      passive: true
    });

    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [goBack, isHome]);

  if (isHome) return null;

  return (
    <nav className="game-navigation" aria-label="Game navigation">
      <button
        type="button"
        className="navigation-button back-button"
        onClick={goBack}
      >
        <span aria-hidden="true">←</span> Back
      </button>

      <button
        type="button"
        className="navigation-button home-button"
        onClick={() => navigate(HOME_PATH)}
      >
        <span aria-hidden="true">⌂</span> Home
      </button>

      <span className="navigation-hint">
        Swipe from either screen edge to go back
      </span>
    </nav>
  );
}
