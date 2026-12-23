import Image from "next/image";
import Link from "next/link";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import { getAllPosts } from "@/lib/blog";
import AppTour from "./AppTour";
import Daisy from "./Daisy";
import GuideFinder, { type Guide } from "./GuideFinder";
import HeroPhone from "./HeroPhone";
import LateChecker from "./LateChecker";
import StickyGetApp from "./StickyGetApp";
import "./home.css";

const NUDGES = [
  ["Payment, day 35", "Waiting on $1,200 from Northside. 35 days."],
  ["Three days before a job", "$2,400 with Maison Lune on Tuesday, still unconfirmed. Worth a check?"],
  ["Contract, 90 days out", "Harbour contract ends in 90 days. Worth a review?"],
  ["Monday morning", "You’re owed $4,450 across 3 jobs. Oldest: 62 days."],
];

// The posts shown before anyone searches, worded as the question a model would ask.
const PICKS: Record<string, [question: string, note: string]> = {
  "how-long-to-get-paid-as-a-model": ["How long does it take to get paid?", "The real timeline, from job to bank account"],
  "how-much-commission-do-modeling-agencies-take": ["How much commission do agencies take?", "And what happens to the rest"],
  "how-to-read-a-modeling-voucher": ["How do I read a modeling voucher?", "Why it could be worth thousands"],
  "model-new-to-industry-finance": ["I just got signed. What about money?", "What nobody tells you when you’re new"],
  "what-to-ask-before-signing-with-a-modeling-agency": ["What should I ask before signing?", "Questions that actually matter"],
  "mother-agency-vs-main-agency": ["Mother agency or main agency?", "Who gets paid, and how"],
  "are-headshots-tax-deductible-models": ["Are headshots tax deductible?", "What models need to know"],
  "australian-model-tax-guide": ["How does tax work in Australia?", "ABN, GST, BAS, deductions and super"],
};

const FAQ = [
  ["Is it really free?", "Yes. There’s no premium tier and there are no ads."],
  ["Can my agency see what I log?", "No. Your records stay on your phone, and you can lock the app. Cloud backup is there if you want it, and it’s off until you choose it."],
  ["Do I need to connect my bank?", "No bank login. You log the job, and mark it paid when the money lands."],
  ["Does it work with more than one agency?", "That’s what it’s for. Every job sits under the agency that booked it, so you can see who owes you what."],
  ["Is there an Android version?", "Not right now. BOOKDU runs on iPhone, iOS 16 or later."],
];

export default function HomePage() {
  // Send only what the search needs to the browser, and leave out hidden posts.
  const posts = getAllPosts().filter((p) => !p.noIndex);
  const guides: Guide[] = [
    ...Object.entries(PICKS).flatMap(([slug, [question, note]]) => {
      const post = posts.find((p) => p.slug === slug);
      return post ? [{ slug, title: post.title, question, note }] : [];
    }),
    ...posts.filter((p) => !(p.slug in PICKS)).map(({ slug, title }) => ({ slug, title })),
  ];

  return (
    <div className="hm">
      <section className="hero">
        <div className="photo">
          <Image src="/home/runway.jpg" alt="" fill priority sizes="(max-width: 780px) 220vw, 90vw" />
        </div>
        <div className="wrap">
          <div>
            <h1>You did the work. See who still owes you.</h1>
            <p className="lead">
              BOOKDU keeps every job, agency and contract in one place, and keeps watching until the
              money lands. Built for models.
            </p>
            <div className="acts">
              <AppStoreBadge size="large" track="home-hero" />
              <span className="free">Free. No premium tier, no ads.</span>
            </div>
          </div>
          <HeroPhone />
        </div>
      </section>

      <section className="pale" id="late">
        <LateChecker />
      </section>

      <section className="show">
        <div className="wrap">
          <h2>Stop carrying it all in your head</h2>
          <AppTour />
        </div>
      </section>

      <section className="nudge">
        <Image src="/home/models.jpg" alt="" fill sizes="(max-width: 780px) 500vw, 170vw" />
        <div className="wrap">
          <h2>It remembers,<br />so you don’t have to</h2>
          <ul>
            {NUDGES.map(([when, text]) => (
              <li key={when}>
                <Daisy />
                <small>{when}</small>
                <b>{text}</b>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="story">
        <div className="wrap">
          <div>
            <h2>She’s not bad with money. She’s busy.</h2>
            <p className="lead">
              Our daughter is a model. We watched her come home from shoots exhausted but buzzing,
              then try to work out which agency owed her what. Some payments she forgot entirely.
              Sometimes a contract would renew because she didn’t know it was ending. So we built her
              something that keeps track.
            </p>
            <Link className="more" href="/about">Read why we built BOOKDU</Link>
          </div>
          <Daisy />
        </div>
      </section>

      <section className="guides">
        <div className="wrap">
          <GuideFinder guides={guides} />
        </div>
      </section>

      <section className="wrap faq">
        <h2>Fair questions</h2>
        <div>
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="end">
        <div className="wrap">
          <div>
            <h2>Log your next job before you leave set</h2>
            <p className="lead">Agency, client, rate, date. It takes about 30 seconds.</p>
            <div className="acts">
              <AppStoreBadge size="large" track="home-bottom" />
            </div>
          </div>
          <div className="qr">
            <Image src="/home/qr.svg" alt="QR code for BOOKDU on the App Store" width={180} height={180} unoptimized />
            Scan with your iPhone
          </div>
        </div>
      </section>
      <StickyGetApp />
    </div>
  );
}
