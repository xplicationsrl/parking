"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { useActivated } from "@/lib/activation";

/**
 * Montează copiii abia când containerul se apropie de viewport. Folosit pentru
 * scenele 3D: până atunci nu se descarcă nici codul lor (three.js). Cu
 * `afterActivation`, așteaptă în plus prima interacțiune a vizitatorului.
 */
export function NearViewport({
  children,
  className,
  margin = "300px",
  afterActivation = false,
}: {
  children: ReactNode;
  className?: string;
  margin?: string;
  afterActivation?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const activated = useActivated();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return (
    <div ref={ref} className={className}>
      {near && (activated || !afterActivation) ? children : null}
    </div>
  );
}
