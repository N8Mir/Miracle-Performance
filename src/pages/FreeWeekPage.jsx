import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import LeadForm from "../components/LeadForm";

const POINTS = [
  "7 days of coached small-group classes",
  "No credit card, no contract",
  "Beginners welcome. Your coach adjusts everything to your level",
];

const STEPS = [
  { n: "01", title: "FILL OUT THE FORM", desc: "Name, email and cell. Your free week is added to your account." },
  { n: "02", title: "PICK YOUR FIRST CLASS", desc: "You go straight to the schedule. New to this? Start with MP Strength or Met-Con." },
  { n: "03", title: "COME TRAIN", desc: "Arrive 10 minutes early and we'll show you around. Then book the rest of your week." },
];

const FAQ = [
  { q: "Do I need experience?", a: "No. We coach beginners and experienced athletes in the same class, and scale the movements to your level." },
  { q: "What should I bring?", a: "Training shoes and a water bottle." },
  { q: "Where are you?", a: "23400 Mercantile Rd, Suites 4 and 5, Beachwood, OH 44122. There's plenty of parking on site." },
  { q: "Who is the free week for?", a: "New local clients, one per person. If you want to stay after your week, memberships are month-to-month." },
];

export default function FreeWeekPage() {
  // Keep the chat bubble, but don't let its greeting pop up over the form.
  React.useEffect(() => {
    document.body.classList.add("no-chat-greeting");
    return () => document.body.classList.remove("no-chat-greeting");
  }, []);

  return (
    <main className="overflow-x-hidden w-full bg-black">
      {/* Offer + form */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="lg:pt-6">
            <span className="font-headline text-primary-dim font-black tracking-widest text-xs uppercase mb-4 block">
              NEW CLIENTS · BEACHWOOD, OH
            </span>
            <h1 className="font-headline font-black text-5xl md:text-7xl tracking-tighter italic uppercase text-white leading-none">
              YOUR FIRST WEEK <span className="text-primary-dim">IS FREE.</span>
            </h1>
            <ul className="mt-8 space-y-4">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3 font-body text-lg text-white/80">
                  <Check className="text-primary-dim shrink-0 mt-1" size={20} />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div id="claim" className="scroll-mt-24">
            <LeadForm />
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 md:py-24 px-6 md:px-8 bg-surface-container-lowest border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline text-4xl md:text-6xl font-black tracking-tighter italic uppercase text-white text-center">
            HOW IT WORKS
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-px bg-outline-variant/20">
            {STEPS.map((s) => (
              <div key={s.n} className="bg-surface-container p-8 md:p-10">
                <div className="font-headline text-5xl font-black text-primary-dim/40">{s.n}</div>
                <h3 className="mt-4 font-headline font-bold text-xl text-white">{s.title}</h3>
                <p className="mt-3 font-body text-on-surface-variant">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center font-body text-on-surface-variant">
            Want to look first?{" "}
            <Link to="/schedule" className="text-white underline">
              See this week's schedule
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Questions */}
      <section className="py-16 md:py-24 px-6 md:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline text-4xl md:text-6xl font-black tracking-tighter italic uppercase text-white">
            BEFORE YOU COME
          </h2>
          <dl className="mt-10 grid md:grid-cols-2 gap-x-16 gap-y-10">
            {FAQ.map((f) => (
              <div key={f.q} className="border-t border-white/15 pt-5">
                <dt className="font-headline font-bold text-lg text-white">{f.q}</dt>
                <dd className="mt-2 font-body text-on-surface-variant">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-primary-dim py-12 md:py-20 px-8 text-center">
        <h2 className="font-headline font-black text-4xl md:text-6xl tracking-tighter uppercase italic text-black">
          READY WHEN YOU ARE.
        </h2>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a href="#claim" className="bg-black text-white px-10 py-5 font-headline font-bold text-lg hover:bg-surface-container transition-all">
            GET MY FREE WEEK
          </a>
          <a href="sms:+12168329212" className="border border-black text-black px-10 py-5 font-headline font-bold text-lg hover:bg-black hover:text-white transition-all">
            TEXT NATE
          </a>
        </div>
      </section>
    </main>
  );
}
