import { EXTERNAL_LINKS } from "@/lib/constants";

/** Never pass anything a visitor typed: only fixed event names and labels. */
export function track(event: string, props?: Record<string, string>) {
  window.posthog?.capture?.(event, props);
}

export const appStoreHref = (cta: string) =>
  `${EXTERNAL_LINKS.appStore}?cta=${encodeURIComponent(cta)}`;
