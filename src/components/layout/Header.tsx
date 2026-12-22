"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GetAppLink } from "@/components/GetAppLink";
import { FOR_MODELS_LINKS, NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // The menu is phone and tablet only, so close it if the window grows.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="sticky top-0 z-40 bg-bg text-text font-[family-name:var(--font-jakarta)] cursor-auto">
      <div className="mx-auto flex h-[68px] w-[min(1200px,100%-40px)] items-center gap-2 min-[350px]:gap-2.5 lg:gap-7">
        <Link
          href="/"
          onClick={close}
          className="mr-auto font-[family-name:var(--font-wide)] text-[17px] min-[350px]:text-[20px] min-[400px]:text-[23px] font-extrabold tracking-tight [font-stretch:118%]"
        >
          BOOKDU
        </Link>
        <nav aria-label="Main" className="hidden gap-6.5 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)} className="py-2.5 font-semibold underline-offset-[6px] hover:underline aria-[current=page]:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
          className="h-11 cursor-pointer rounded-full border-[1.5px] border-current px-2.5 text-[15px] font-semibold min-[350px]:px-3 min-[350px]:text-base min-[400px]:px-3.5 lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        <GetAppLink cta="header" className="inline-flex h-11 items-center whitespace-nowrap rounded-full bg-[#f7cd45] px-3 text-[15px] font-bold min-[350px]:px-3.5 min-[350px]:text-base min-[400px]:px-4 text-[#2b2e26] hover:bg-[#ffdc68] sm:px-5">
          Get the app
        </GetAppLink>
      </div>
      {open && (
        <nav
          id="site-menu"
          aria-label="Menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-68px)] overflow-y-auto border-t border-border bg-bg px-5 pt-3 pb-16 lg:hidden"
        >
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={current(l.href)} className="block py-3 text-[22px] font-bold aria-[current=page]:underline">
              {l.label}
            </Link>
          ))}
          <p className="mt-6 mb-1 text-text-muted">For models</p>
          {FOR_MODELS_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={current(l.href)} className="block py-2.5 text-lg font-semibold aria-[current=page]:underline">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
