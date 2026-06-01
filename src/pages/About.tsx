import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Helmet } from "react-helmet";
import { Reveal } from "@/components/site/Reveal";
import { CTA, PageHero } from "@/components/site/PageHero";
import danceImg from "@/assets/couple-dance.jpg";

export default function About() {
  return (
    <>
      <Helmet>
        <title>The House — Maison Aurelle</title>
        <meta
          name="description"
          content="A private atelier of designers, planners and producers crafting weddings as singular works of art."
        />
        <meta property="og:title" content="The House — Maison Aurelle" />
        <meta property="og:description" content="A private atelier crafting weddings as singular works of art." />
        <link rel="canonical" href="/about" />
      </Helmet>
      <PageHero
        kicker="The House"
        title={<>An atelier, not <em className="gold-text not-italic">an agency.</em></>}
        sub="Founded in Paris in 2007. Twenty principals across three continents. Fewer than twelve weddings each year."
      />

      <section className="relative bg-background py-28">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-14">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={danceImg}
                alt="Couple in a marble palazzo"
                loading="lazy"
                width={1280}
                height={1600}
                className="size-full object-cover"
              />
            </div>
          </Reveal>
          <div className="flex flex-col justify-center">
            <Reveal>
              <span className="text-[10px] uppercase tracking-[0.4em] text-gold/90">Origins</span>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-display mt-6 leading-[1.06] text-ivory" style={{ fontSize: "clamp(2rem, 3.6vw, 3.25rem)" }}>
                Founded by a couturier and a hotelier.
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  Camille Aurelle trained at Maison Margiela before opening her first atelier on rue Saint-Honoré in 2007. Her partner, Étienne, came from the Ritz Paris.
                </p>
                <p>
                  What began as twelve invitations to friends' weddings became a discreet practice serving families across Europe, India, and the Gulf — a single design conversation that stretches from the first table sketch to the last guest's departure.
                </p>
                <p>
                  Every wedding is led personally by one of three principals. There is no junior team, no template, and no second draft.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative bg-noir py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-14">
          <Reveal>
            <h2 className="font-display max-w-3xl leading-[1.06] text-ivory" style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}>
              Our <em className="gold-text not-italic">principles</em>.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.t} delay={i * 100}>
                <div className="border-t border-gold/30 pt-8">
                  <div className="text-[10px] uppercase tracking-[0.4em] text-gold/80">{p.n}</div>
                  <h3 className="font-display mt-5 text-2xl text-ivory">{p.t}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-background py-28">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
          <Reveal className="lg:col-span-5">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold/90">Press</span>
            <h2 className="font-display mt-6 leading-[1.06] text-ivory" style={{ fontSize: "clamp(2rem, 3.6vw, 3.25rem)" }}>
              In the rooms that watch <em className="gold-text not-italic">luxury</em>.
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-6 self-end lg:col-span-7 lg:grid-cols-2">
            {PRESS.map((q, i) => (
              <Reveal key={i} delay={i * 80}>
                <figure className="glass p-6">
                  <blockquote className="font-display text-lg leading-snug text-ivory">"{q.q}"</blockquote>
                  <figcaption className="mt-4 text-[10px] uppercase tracking-[0.4em] text-gold/80">— {q.s}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

const PRINCIPLES = [
  { n: "01", t: "Discretion", d: "We never publish a wedding without family consent. Most of our work is never seen." },
  { n: "02", t: "Singularity", d: "No two of our weddings share a vendor list, a colour story, or a sequence." },
  { n: "03", t: "Hospitality", d: "Hotel-trained service is our standard — from welcome flutes to airport farewells." },
  { n: "04", t: "Craft", d: "Florals, paper, lighting and linens are built in-house at our Paris atelier." },
  { n: "05", t: "Tempo", d: "Production schedules are timed to the minute. Couples are never rushed." },
  { n: "06", t: "Restraint", d: "We design for taste that outlasts trends. Nothing is added without reason." },
];

const PRESS = [
  { q: "The most thoughtfully composed wedding we have published this decade.", s: "Vogue Weddings" },
  { q: "A standard-setter in destination ceremony.", s: "Condé Nast Traveler" },
  { q: "Genuine couture, applied to celebration.", s: "Harper's Bazaar" },
  { q: "Quiet authority. Spectacular results.", s: "Tatler" },
];
