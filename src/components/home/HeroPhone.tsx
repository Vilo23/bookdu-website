"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { track } from "@/lib/track";
import Daisy from "./Daisy";

// Made-up sample jobs, oldest first.
const JOBS = [
  { agency: "Northside", work: "Resort show", amount: 1200, days: 62 },
  { agency: "Maison Lune", work: "Knitwear lookbook", amount: 2400, days: 41 },
  { agency: "Harbour", work: "Skincare stills", amount: 850, days: 12 },
];
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function HeroPhone() {
  const [paid, setPaid] = useState<number[]>([]);
  const [open, setOpen] = useState(false);
  const jobsRef = useRef<HTMLDivElement>(null);
  const niceRef = useRef<HTMLButtonElement>(null);

  const waiting = JOBS.filter((_, i) => !paid.includes(i));
  const allPaid = waiting.length === 0;
  const last = paid.length ? JOBS[paid[paid.length - 1]] : null;

  const markPaid = (i: number) => {
    // Render first, so keyboard focus can move to the button that appears.
    flushSync(() => {
      setPaid((p) => [...p, i]);
      setOpen(true);
    });
    niceRef.current?.focus({ preventScroll: true });
    track("home_demo_mark_paid");
  };

  const close = () => {
    flushSync(() => {
      if (allPaid) setPaid([]);
      setOpen(false);
    });
    jobsRef.current?.querySelector("button")?.focus({ preventScroll: true });
  };

  return (
    <div className="phone" role="group" aria-label="Try the app with sample jobs">
      <div className="logo" aria-hidden="true">BOOKDU</div>
      <div className="owed">
        <span>{allPaid ? "All paid" : "You’re owed"}</span>
        <b>{usd(waiting.reduce((sum, j) => sum + j.amount, 0))}</b>
        <span>
          {allPaid
            ? "Nothing left to chase"
            : `across ${waiting.length} job${waiting.length > 1 ? "s" : ""}. Oldest: ${waiting[0].days} days`}
        </span>
      </div>
      <div ref={jobsRef} inert={open}>
        {JOBS.map((job, i) => {
          const isPaid = paid.includes(i);
          return (
            <div key={job.agency} className={isPaid ? "job paid" : "job"}>
              <b>{job.agency}</b>
              <span className="amt">{usd(job.amount)}</span>
              <small>{job.work}</small>
              <small className={job.days >= 35 && !isPaid ? "late" : undefined}>
                {isPaid ? "Paid" : `${job.days} days`}
              </small>
              {!isPaid && (
                <button type="button" onClick={() => markPaid(i)} aria-label={`Mark paid: ${job.agency} job`}>
                  Mark paid
                </button>
              )}
            </div>
          );
        })}
      </div>
      <div className={open ? "pop on" : "pop"} role="status">
        {last && (
          <>
            <Daisy key={paid.length} />
            <b>{usd(last.amount)} received!</b>
            <span>from {last.agency}</span>
          </>
        )}
        <button type="button" ref={niceRef} onClick={close}>
          {allPaid ? "Start again" : "Nice!"}
        </button>
      </div>
    </div>
  );
}
