'use client';
import { useEffect, useState } from 'react';

/** A fake terminal line that types itself out in a loop. */
export function Typer({ text }: { text: string }) {
  const [n, setN] = useState(text.length);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0, dir = 1, wait = 0;
    setN(0);
    const t = setInterval(() => {
      if (wait > 0) { wait--; return; }
      i += dir;
      setN(i);
      if (i >= text.length) { dir = -1; wait = 22; }
      else if (i <= 0) { dir = 1; wait = 6; }
    }, 70);
    return () => clearInterval(t);
  }, [text]);
  return <span>{text.slice(0, n)}<span className="caret">▍</span></span>;
}
