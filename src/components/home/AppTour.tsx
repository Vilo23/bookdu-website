"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const TOUR = [
  {
    title: "Know who owes you",
    text: "Every job stays on the list until you mark it paid. You see the agency, the amount and the date you worked.",
    link: { href: "/payment-tracker", label: "How payment tracking works" },
    image: "/home/screen-waiting.jpg",
    alt: "BOOKDU jobs screen showing two jobs waiting on payment",
  },
  {
    title: "Never get stuck in a contract",
    text: "Upload the PDF and set the end date. You get a reminder 90 days out, on your notice deadline, and the day before it ends.",
    link: { href: "/features", label: "See every feature" },
    image: "/home/screen-contracts.jpg",
    alt: "BOOKDU contracts screen showing the days remaining on each contract",
  },
  {
    title: "See what’s actually confirmed",
    text: "Shows, castings and fittings on one calendar. Confirmed and unconfirmed jobs are different colours.",
    link: { href: "/screenshots", label: "See more of the app" },
    image: "/home/screen-calendar.jpg",
    alt: "BOOKDU calendar screen with a confirmed and an unconfirmed job",
  },
  {
    title: "Hand tax time to your accountant",
    text: "Snap receipts as you go. Then export your jobs and expenses and send them over.",
    link: { href: "/tax-and-expenses", label: "What models can claim" },
    image: "/home/screen-export.jpg",
    alt: "BOOKDU export screen for jobs and expenses",
  },
];

export default function AppTour() {
  const [active, setActive] = useState(0);
  return (
    <div className="tour">
      <div>
        {TOUR.map((t, i) => (
          <div className="row" key={t.title}>
            <h3>
              <button type="button" aria-expanded={i === active} aria-controls={`tour-${i}`} onClick={() => setActive(i)}>
                {t.title}
              </button>
            </h3>
            <div className="panel" id={`tour-${i}`} hidden={i !== active}>
              <p>{t.text}</p>
              <Link href={t.link.href}>{t.link.label}</Link>
            </div>
          </div>
        ))}
      </div>
      <div className="stage">
        <Image key={active} src={TOUR[active].image} alt={TOUR[active].alt} width={640} height={1385} sizes="300px" />
      </div>
    </div>
  );
}
