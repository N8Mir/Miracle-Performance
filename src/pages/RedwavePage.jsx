import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const MEMBER_LOGIN = "https://www.wellnessliving.com/login/miracleperformance";

const WAYS = [
  { title: "AFTER YOUR WORKOUT", desc: "Finish class, then cool down in the heat before you head out." },
  { title: "STRETCH + MOBILITY", desc: "Work through hips, hamstrings, back and shoulders at your own pace." },
  { title: "HEAT + LIGHT ONLY", desc: "Skip the stretching. Sit or lie down with the infrared heat and red light on." },
];

const FACTS = [
  { stat: "10–30", label: "MINUTES" },
  { stat: "SELF-LED", label: "AT YOUR OWN PACE" },
  { stat: "$0", label: "INCLUDED FOR MEMBERS" },
];

const BENEFITS = [
  { title: "Infrared heat", desc: "Warms you up so stretching and mobility work feel easier." },
  { title: "Red + near-infrared light", desc: "Wavelengths from 630 to 850nm, a range that's been studied for muscle recovery and soreness." },
  { title: "Time to slow down", desc: "A calm room, away from the training floor." },
];

export default function RedwavePage() {
  return (
    <main className="overflow-x-hidden w-full bg-black">
      {/* Hero */}
      <section className="relative pt-32 md:pt-44 pb-16 md:pb-24 px-6 md:px-8">
        <div className="absolute inset-0 opacity-40 bg-[url('/redwave-studio.webp')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/60 to-black" />
        <div className="relative max-w-7xl mx-auto">
          <img src="/redwave-logo.webp" alt="Redwave" width={1993} height={570} className="w-44 h-auto" />
          <h1 className="mt-6 font-headline font-black text-5xl md:text-8xl tracking-tighter italic uppercase text-white leading-none">
            INFRARED <span className="text-redwave text-glow-red">RECOVERY</span>
          </h1>
          <p className="mt-6 font-body text-xl text-white/80 max-w-2xl">
            Self-led sessions with infrared heat and red light. Come in after class, stretch, or just
            relax. Members only, and included free with every membership.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={MEMBER_LOGIN}
              target="_blank"
              rel="noreferrer"
              className="bg-redwave text-black text-center font-headline font-bold text-lg px-10 py-5 hover:bg-white transition-all"
            >
              MEMBERS: BOOK A SESSION
            </a>
            <Link
              to="/pricing"
              className="border border-white/40 text-white text-center font-headline font-bold text-lg px-10 py-5 hover:bg-white hover:text-black transition-all"
            >
              SEE MEMBERSHIPS
            </Link>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-14 gap-y-6 border-t border-white/15 pt-8">
            {FACTS.map((f) => (
              <div key={f.label}>
                <div className="font-headline font-black text-3xl text-redwave">{f.stat}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-white/70">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to use it */}
      <section className="py-16 md:py-24 px-6 md:px-8 bg-surface-container-lowest border-t border-redwave/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline text-4xl md:text-6xl font-black tracking-tighter italic uppercase text-white">
            THREE WAYS TO USE IT
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-px bg-outline-variant/20">
            {WAYS.map((w) => (
              <div key={w.title} className="bg-surface-container p-8 md:p-10 border-t-4 border-redwave">
                <h3 className="font-headline font-bold text-xl text-white">{w.title}</h3>
                <p className="mt-3 font-body text-on-surface-variant">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The studio */}
      <section className="py-16 md:py-24 px-6 md:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <img
            src="/redwave-studio.webp"
            alt="Inside the Redwave infrared studio at Miracle Performance"
            width={1600}
            height={1200}
            loading="lazy"
            className="w-full h-auto border border-redwave/20"
          />
          <div>
            <h2 className="font-headline text-4xl md:text-5xl font-black tracking-tighter italic uppercase text-white">
              WHAT'S IN THE ROOM
            </h2>
            <ul className="mt-8 space-y-6">
              {BENEFITS.map((b) => (
                <li key={b.title} className="flex gap-3">
                  <Check className="text-redwave shrink-0 mt-1" size={20} />
                  <div>
                    <div className="font-headline font-bold text-white">{b.title}</div>
                    <p className="mt-1 font-body text-on-surface-variant">{b.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 font-body text-sm text-on-surface-variant">
              Redwave is a wellness service, not medical treatment. Check with your doctor first if
              you're pregnant, have a heart condition or are sensitive to heat.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-redwave py-12 md:py-20 px-8 text-center">
        <h2 className="font-headline font-black text-4xl md:text-6xl tracking-tighter uppercase italic text-black">
          NOT A MEMBER YET?
        </h2>
        <p className="mt-4 font-body text-lg text-black/80">
          Start with a free week of classes. Redwave comes with your membership when you join.
        </p>
        <Link
          to="/free-week"
          className="mt-8 inline-block bg-black text-white px-10 py-5 font-headline font-bold text-lg hover:bg-surface-container transition-all"
        >
          GET MY FREE WEEK
        </Link>
      </section>
    </main>
  );
}
