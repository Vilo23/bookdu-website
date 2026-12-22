"use client";

import Link from "next/link";
import { useState } from "react";

export interface Guide {
  slug: string;
  title: string;
  /** Set on the hand-picked guides, which show before anyone searches. */
  question?: string;
  note?: string;
}

export default function GuideFinder({ guides }: { guides: Guide[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = words.length
    ? guides
        .filter((g) => {
          const text = `${g.title} ${g.question ?? ""} ${g.note ?? ""}`.toLowerCase();
          return words.every((w) => text.includes(w));
        })
        .slice(0, 10)
    : guides.filter((g) => g.question);

  return (
    <>
      <div className="top">
        <h2>The money stuff nobody explains</h2>
        <label htmlFor="guide-search">
          Find a guide
          <input
            id="guide-search"
            type="search"
            placeholder="Try commission, voucher or tax"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <ul>
        {shown.map((g) => (
          <li key={g.slug}>
            <Link href={`/blog/${g.slug}`}>
              {g.question ?? g.title}
              {g.note && <small>{g.note}</small>}
            </Link>
          </li>
        ))}
      </ul>
      <p className="none" role="status">
        {shown.length === 0 && "No guide on that yet. Try a shorter word, like tax."}
      </p>
      <Link className="more" href="/blog">See all guides</Link>
    </>
  );
}
