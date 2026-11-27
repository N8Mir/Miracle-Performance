import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

// Black Friday 2026. Deals run through Monday, November 30 (Eastern).
// After that the page switches itself to a "deals have ended" message.
const DEALS_END = new Date("2026-12-01T00:00:00-05:00");

const WL = "https://www.wellnessliving.com/rs/";
const item = (idSale, kId) =>
  `${WL}catalog-view.html?k_business=136685&id_sale=${idSale}&k_id=${kId}`;

const STORE_URL = `${WL}catalog-list.html?a_shop_category%5B%5D=990334&is_filter=1&k_business=136685`;

const MEMBERSHIPS = [
  { name: "UNLIMITED", detail: "Unlimited sessions", price: "$1,750", save: "SAVE $830", url: item(1, 4383503) },
  { name: "4X / WEEK", detail: "16 sessions a month", price: "$1,600", save: "SAVE $548", url: item(1, 4383504) },
  { name: "3X / WEEK", detail: "12 sessions a month", price: "$1,500", save: "SAVE $408", url: item(1, 4383505) },
];

const PILATES_PACKS = [
  {
    name: "PRIVATE 5-PACK",
    links: [
      { label: "MEMBER RATE", url: item(2, 4333030) },
      { label: "NEW CLIENT RATE", url: item(2, 4332999) },
    ],
  },
  {
    name: "DUET 5-PACK",
    note: "Per person",
    links: [
      { label: "MEMBER RATE", url: item(2, 4333024) },
      { label: "NEW CLIENT RATE", url: item(2, 4333008) },
    ],
  },
];

const GIFT_CARDS = [
  { name: "PRIVATE SESSION", price: "$80", was: "Normally $100", url: item(7, 174616) },
  { name: "DUET SESSION", price: "$50", was: "Normally $60 · per person", url: item(7, 174618) },
];

const INTRO_URL = item(2, 4332990);

function Ext({ href, className, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

const BTN =
  "inline-flex items-center justify-center gap-2 bg-primary-dim text-black font-headline font-bold text-xs uppercase tracking-widest px-6 py-4 hover:bg-blue-400 transition-all";
const BTN_GHOST =
  "inline-flex items-center justify-center gap-2 border border-outline-variant text-white font-headline font-bold text-xs uppercase tracking-widest px-6 py-4 hover:border-primary-dim hover:text-primary-dim transition-all";

function Code({ children }) {
  return (
    <span className="inline-block border border-dashed border-primary-dim text-primary-dim font-headline font-black tracking-widest px-3 py-1 text-base align-middle">
      {children}
    </span>
  );
}

function Deal({ number, title, children, alt }) {
  return (
    <section className={`py-14 md:py-20 px-6 md:px-8 ${alt ? "bg-surface-container-lowest" : "bg-black"}`}>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="font-headline font-black text-4xl md:text-5xl text-primary-dim/30 leading-none">
            {number}
          </span>
          <h2 className="font-headline text-3xl md:text-5xl font-black tracking-tighter italic uppercase text-white leading-none">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function BlackFridayPage() {
  const ended = Date.now() >= DEALS_END.getTime();

  if (ended) {
    return (
      <div role="main" className="overflow-x-hidden w-full">
        <section className="bg-black py-24 md:py-32 px-6 md:px-8 text-center">
          <span className="font-headline text-primary-dim font-black tracking-widest text-xs uppercase mb-6 block">
            BLACK FRIDAY 2026
          </span>
          <h1 className="font-headline font-black text-5xl md:text-7xl tracking-tighter italic uppercase text-white leading-none mb-6">
            THESE DEALS HAVE ENDED.
          </h1>
          <p className="font-body text-on-surface-variant text-lg max-w-lg mx-auto mb-10">
            Our Black Friday deals ran through Monday, November 30. Our regular pricing is still
            month-to-month with no contracts.
          </p>
          <Link to="/pricing" className={BTN}>
            SEE PRICING
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div role="main" className="overflow-x-hidden w-full">
      {/* Header */}
      <section className="bg-black pt-20 pb-14 md:pt-28 md:pb-20 px-6 md:px-8 text-center">
        <span className="font-headline text-primary-dim font-black tracking-widest text-xs uppercase mb-6 block">
          LIVE NOW THROUGH MONDAY, NOVEMBER 30
        </span>
        <h1 className="font-headline font-black text-5xl md:text-8xl tracking-tighter italic uppercase text-white leading-none mb-6">
          BLACK FRIDAY<br />
          <span className="text-primary-dim">DEALS.</span>
        </h1>
        <p className="font-body text-on-surface-variant text-lg md:text-xl max-w-xl mx-auto mb-10">
          Four deals for the gym and for Room 216, our new Pilates studio. Each one has its own
          link to buy.
        </p>
        <div className="flex flex-wrap justify-center gap-px bg-outline-variant/20 border border-outline-variant/20 max-w-3xl mx-auto">
          {[
            ["#packs", "20% OFF SESSION PACKS"],
            ["#memberships", "1-YEAR MEMBERSHIPS"],
            ["#pilates", "20% OFF PILATES 5-PACKS"],
            ["#gift-cards", "PILATES GIFT CARDS"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="flex-1 basis-1/2 md:basis-0 bg-surface-container px-4 py-4 font-headline font-bold text-[11px] uppercase tracking-widest text-white hover:text-primary-dim transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </section>

      {/* 1. Session packages */}
      <div id="packs" className="scroll-mt-24">
        <Deal number="01" title="20% OFF SESSION PACKAGES" alt>
          <p className="font-body text-on-surface-variant text-lg max-w-2xl mb-6">
            Take 20% off any Session Package of 5, 10, 20, or 30. All sessions have a 1-year
            expiration, so stock up for the year.
          </p>
          <p className="font-body text-white text-lg mb-8">
            Use code <Code>BF2026</Code> at checkout.
          </p>
          <Ext href={STORE_URL} className={BTN}>
            SHOP SESSION PACKAGES <ArrowUpRight size={16} />
          </Ext>
        </Deal>
      </div>

      {/* 2. Paid-in-full memberships */}
      <div id="memberships" className="scroll-mt-24">
        <Deal number="02" title="ONE-YEAR PAID-IN-FULL MEMBERSHIPS">
          <p className="font-body text-on-surface-variant text-lg max-w-2xl mb-8">
            Our lowest membership pricing of the year.{" "}
            <strong className="text-white">Only 2 of each are available.</strong> When they are
            gone, they are gone.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant/20 border border-outline-variant/20">
            {MEMBERSHIPS.map((m) => (
              <div key={m.name} className="bg-surface-container p-8 flex flex-col">
                <h3 className="font-headline text-xl font-black uppercase tracking-tight text-white">
                  {m.name}
                </h3>
                <p className="font-body text-sm text-on-surface-variant mb-6">{m.detail}</p>
                <div className="font-headline font-black text-5xl text-white leading-none mb-2">
                  {m.price}
                </div>
                <div className="font-headline text-primary-dim font-black tracking-widest text-xs uppercase mb-8">
                  {m.save}
                </div>
                <Ext href={m.url} className={`${BTN} mt-auto`}>
                  BUY NOW <ArrowUpRight size={16} />
                </Ext>
              </div>
            ))}
          </div>
        </Deal>
      </div>

      {/* 3. Pilates 5-packs */}
      <div id="pilates" className="scroll-mt-24">
        <Deal number="03" title="20% OFF PILATES 5-PACKS" alt>
          <p className="font-body text-on-surface-variant text-lg max-w-2xl mb-6">
            Take 20% off a 5-pack of Private or Duet reformer sessions at{" "}
            <Link to="/pilates" className="text-white underline underline-offset-4 hover:text-primary-dim">
              Room 216 – A Pilates Practice
            </Link>
            .
          </p>
          <p className="font-body text-white text-lg mb-8">
            Use code <Code>PILATESBF</Code> at checkout.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/20 border border-outline-variant/20">
            {PILATES_PACKS.map((p) => (
              <div key={p.name} className="bg-surface-container p-8">
                <h3 className="font-headline text-xl font-black uppercase tracking-tight text-white">
                  {p.name}
                </h3>
                <p className="font-body text-sm text-on-surface-variant mb-6">
                  {p.note || " "}
                </p>
                <div className="flex flex-wrap gap-3">
                  {p.links.map((l, i) => (
                    <Ext key={l.label} href={l.url} className={i === 0 ? BTN : BTN_GHOST}>
                      {l.label} <ArrowUpRight size={16} />
                    </Ext>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Deal>
      </div>

      {/* 4. Pilates gift cards */}
      <div id="gift-cards" className="scroll-mt-24">
        <Deal number="04" title="SINGLE-SESSION PILATES GIFT CARDS">
          <p className="font-body text-on-surface-variant text-lg max-w-2xl mb-8">
            Buy one for yourself, and as many as you want to give to friends and family (one use
            per person).
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/20 border border-outline-variant/20">
            {GIFT_CARDS.map((g) => (
              <div key={g.name} className="bg-surface-container p-8 flex flex-col">
                <h3 className="font-headline text-xl font-black uppercase tracking-tight text-white mb-6">
                  {g.name}
                </h3>
                <div className="font-headline font-black text-5xl text-white leading-none mb-2">
                  {g.price}
                </div>
                <div className="font-body text-sm text-on-surface-variant mb-8">{g.was}</div>
                <Ext href={g.url} className={`${BTN} mt-auto`}>
                  BUY GIFT CARD <ArrowUpRight size={16} />
                </Ext>
              </div>
            ))}
          </div>

          <div className="mt-8 border border-outline-variant/20 bg-surface-container-low p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-headline text-lg font-black uppercase tracking-tight text-white mb-1">
                NEW TO PILATES?
              </h3>
              <p className="font-body text-on-surface-variant">
                If you haven't tried your $50 private intro session yet, you can purchase it here.
              </p>
            </div>
            <Ext href={INTRO_URL} className={`${BTN_GHOST} shrink-0`}>
              BUY INTRO · $50 <ArrowUpRight size={16} />
            </Ext>
          </div>
        </Deal>
      </div>

      {/* Close */}
      <section className="bg-surface-container-lowest py-14 md:py-20 px-6 md:px-8 text-center">
        <p className="font-headline text-primary-dim font-black tracking-widest text-xs uppercase mb-4">
          DEALS END MONDAY, NOVEMBER 30
        </p>
        <p className="font-body text-on-surface-variant text-lg max-w-xl mx-auto">
          Questions?{" "}
          <a href="sms:12168329212" className="text-white underline underline-offset-4 hover:text-primary-dim">
            Text us at 216-832-9212
          </a>
          .
        </p>
      </section>
    </div>
  );
}
