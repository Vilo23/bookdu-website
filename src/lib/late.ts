/** BOOKDU reminds you about unpaid jobs at these ages, in days. */
export const FIRST_NUDGE = 35;
export const SECOND_NUDGE = 56;

/** Whole days from one YYYY-MM-DD date to another, or null if either is not a real date. */
export function daysBetween(from: string, to: string): number | null {
  const parse = (s: string) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    return m && +m[1] > 1999 ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : null;
  };
  const a = parse(from);
  const b = parse(to);
  return a === null || b === null ? null : Math.round((b - a) / 864e5);
}

/** The visitor's local date, `daysAgo` days back, as YYYY-MM-DD. */
export function localDate(daysAgo = 0): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function verdict(days: number | null): string {
  if (days === null) return "Add the job date to see where it stands.";
  if (days < 0) return "This job hasn’t happened yet. Log it now so it’s not forgotten.";
  if (days < FIRST_NUDGE) {
    const left = FIRST_NUDGE - days;
    return `Too early to worry. BOOKDU would nudge you in ${left} day${left === 1 ? "" : "s"}.`;
  }
  return days < SECOND_NUDGE ? "Worth a friendly check-in." : "Time to chase it.";
}

export function followUp(days: number, agency: string, amount: string, when: string): string {
  const hi = `Hi${agency ? ` ${agency} team` : ""}, `;
  const job = `my job on ${when}${amount ? ` (${amount})` : ""}`;
  if (days < FIRST_NUDGE) return `${hi}could you let me know when payment for ${job} is expected? Thanks.`;
  if (days < SECOND_NUDGE)
    return `${hi}just checking in on payment for ${job}. It’s been ${days} days. Do you know when it’s due to land? Thanks.`;
  return `${hi}following up on payment for ${job}. It’s now been ${days} days. Has the client paid, and what date can I expect it? Thanks.`;
}
