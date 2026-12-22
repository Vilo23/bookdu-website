"use client";

import { useEffect, useState } from "react";
import { GetAppLink } from "@/components/GetAppLink";

/** Phone-only download button, shown between the hero and the footer. */
export default function StickyGetApp() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hm .hero");
    const footer = document.querySelector("body > footer");
    if (!hero || !footer) return;
    // Hidden over the hero (it has its own button) and over the footer (it would cover links).
    const inView = new Set<Element>([hero]);
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      setOn(inView.size === 0);
    });
    observer.observe(hero);
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  return (
    <GetAppLink cta="home-sticky" className={on ? "get stick on" : "get stick"}>
      Get the app, it’s free
    </GetAppLink>
  );
}
