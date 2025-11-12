import { useState, useEffect, useCallback, useRef } from "react";
import "./BtnToTop.css";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const rafRef = useRef(null);
  const isScrollingRef = useRef(false);

  const updateScrollState = useCallback(() => {
    const scrolled = window.pageYOffset || document.documentElement.scrollTop;
    const maxHeight =
      Math.max(
        document.body.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.clientHeight,
        document.documentElement.scrollHeight,
        document.documentElement.offsetHeight
      ) - window.innerHeight;

    const progress =
      maxHeight > 0
        ? Math.min(Math.max((scrolled / maxHeight) * 100, 0), 100)
        : 0;

    setScrollProgress(progress);
    setIsVisible(scrolled > 200);
    isScrollingRef.current = false;
  }, []);

  useEffect(() => {
    updateScrollState();

    const handleScroll = () => {
      if (!isScrollingRef.current) {
        isScrollingRef.current = true;
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(updateScrollState);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateScrollState]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (!isVisible) return null;

  const circumference = 2 * Math.PI * 22;
  const strokeDashoffset = circumference * (1 - scrollProgress / 100);

  return (
    <button
      onClick={scrollToTop}
      className="scroll-btn"
      aria-label="Scroll to top"
    >
      <svg className="scroll-progress" viewBox="0 0 50 50">
        <circle
          cx="25"
          cy="25"
          r="22"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="2"
          fill="none"
        />
        <circle
          cx="25"
          cy="25"
          r="22"
          stroke="white"
          strokeWidth="2"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>

      <div className="scroll-icon">
        <svg viewBox="0 0 24 24">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </div>

      <div className="scroll-glow"></div>
    </button>
  );
}
