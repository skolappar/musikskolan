import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

/* Skolappar's Kotten home button owns the top-left 80 × 80 px of every app, so the app's own
   Hem button keeps clear of it: when the header would put it in that corner, it moves right. */
const KOTTEN = 88;

export function BackButton() {
  const ref = useRef<HTMLAnchorElement>(null);
  const [shift, setShift] = useState(0);
  useLayoutEffect(() => {
    const fit = () => {
      const el = ref.current;
      if (!el) return;
      const natural = el.getBoundingClientRect().left - (parseFloat(el.style.marginLeft) || 0);
      setShift(Math.max(0, Math.ceil(KOTTEN - natural)));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <Link
      ref={ref}
      to="/"
      style={{ marginLeft: shift }}
      aria-label="Hem"
      className="inline-flex shrink-0 items-center gap-2 rounded-full bg-card px-4 py-2 font-fredoka font-semibold text-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl bounce-click"
    >
      <Home size={20} />
      <span className="hidden sm:inline">Hem</span>
    </Link>
  );
}
