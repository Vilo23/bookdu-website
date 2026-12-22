export const EXTERNAL_LINKS = {
  privacyPolicy: "https://vilo23.github.io/bookdu-legal/privacy-policy.html",
  support: "https://vilo23.github.io/bookdu-legal/support.html",
  appStore: "https://apps.apple.com/us/app/bookdu/id6757381396",
  instagram: "https://www.instagram.com/bookdu.co/",
  tiktok: "https://www.tiktok.com/@bookdu.co",
} as const;

export const FOR_MODELS_LINKS = [
  { href: "/payment-tracker", label: "Model Payment Tracker" },
  { href: "/expense-tracker", label: "Expense Tracker" },
  { href: "/tax-and-expenses", label: "Tax & Expenses" },
  { href: "/guides/model-tax/australia", label: "Australian Model Tax Guide" },
  { href: "/glossary", label: "Glossary" },
] as const;

export const NAV_LINKS = [
  { href: "/#late", label: "Is my money late?" },
  { href: "/features", label: "The app" },
  { href: "/blog", label: "Money guides" },
  { href: "/about", label: "Our story" },
] as const;
