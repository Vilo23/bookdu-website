"use client";

import { appStoreHref, track } from "@/lib/track";

/** Text button to the App Store, tracked the same way as AppStoreBadge. */
export function GetAppLink({ cta, className, children, tabIndex }: {
  cta: string;
  className?: string;
  children: React.ReactNode;
  tabIndex?: number;
}) {
  const href = appStoreHref(cta);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={cta}
      className={className}
      tabIndex={tabIndex}
      onClick={() => track("app_store_click", { cta, href })}
    >
      {children}
    </a>
  );
}
