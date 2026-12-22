"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { FIRST_NUDGE, SECOND_NUDGE, daysBetween, followUp, localDate, verdict } from "@/lib/late";
import { track } from "@/lib/track";

const noop = () => () => {};

export default function LateChecker() {
  // The page is built ahead of time, so "today" is only known in the browser.
  const today = useSyncExternalStore(noop, () => localDate(), () => "");
  const [agency, setAgency] = useState("Northside");
  const [amount, setAmount] = useState("$1,200");
  const [picked, setPicked] = useState<string | null>(null);
  const [copy, setCopy] = useState("Copy message");
  const msgRef = useRef<HTMLDivElement>(null);

  const date = picked ?? (today && localDate(62));
  // Before the browser takes over, show the same 62-day sample.
  const days = today ? daysBetween(date, today) : 62;
  const showMessage = !!today && days !== null && days >= 0;
  const when = showMessage
    ? new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { day: "numeric", month: "long" })
    : "";

  const onCopy = async () => {
    const el = msgRef.current;
    if (!el) return;
    try {
      await navigator.clipboard.writeText(el.textContent ?? "");
      setCopy("Copied");
      track("home_late_copy");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
      setCopy("Selected, now copy it");
    }
    setTimeout(() => setCopy("Copy message"), 2200);
  };

  // ph-no-capture: analytics must never see what someone types here.
  return (
    <div className="wrap check ph-no-capture">
      <div>
        <h2>Is my money late?</h2>
        <p className="lead">
          Put in a job you’re still waiting on. We’ll tell you where it stands and write the awkward
          message for you. Nothing you type leaves this page.
        </p>
        <div className="fields">
          <label htmlFor="late-agency">
            Agency
            <input id="late-agency" value={agency} maxLength={40} autoComplete="off" onChange={(e) => setAgency(e.target.value)} />
          </label>
          <div className="two">
            <label htmlFor="late-amount">
              Amount
              <input id="late-amount" value={amount} maxLength={16} autoComplete="off" onChange={(e) => setAmount(e.target.value)} />
            </label>
            <label htmlFor="late-date">
              Job date
              <input id="late-date" type="date" value={date} onChange={(e) => setPicked(e.target.value)} />
            </label>
          </div>
        </div>
      </div>
      <div className="result">
        <div className="days">
          {days === null ? "No date" : days < 0 ? "Not yet" : `${days} day${days === 1 ? "" : "s"}`}
        </div>
        <p className="verdict" aria-live="polite">{verdict(days)}</p>
        <div className="line" aria-hidden="true">
          <i style={{ width: `${Math.max(0, Math.min(100, days ?? 0))}%` }} />
          <u style={{ left: `${FIRST_NUDGE}%` }} />
          <u style={{ left: `${SECOND_NUDGE}%` }} />
        </div>
        <div className="marks">
          <span style={{ left: `${FIRST_NUDGE}%` }}>{FIRST_NUDGE} days<br />nudge 1</span>
          <span style={{ left: `${SECOND_NUDGE}%` }}>{SECOND_NUDGE} days<br />nudge 2</span>
        </div>
        {showMessage && (
          <>
            <div className="msg" ref={msgRef}>{followUp(days, agency.trim(), amount.trim(), when)}</div>
            <button type="button" className="get" onClick={onCopy}>{copy}</button>
          </>
        )}
      </div>
    </div>
  );
}
