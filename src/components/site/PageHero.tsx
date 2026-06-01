import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";

export function PageHero({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: React.ReactNode;
  sub: string;
}) {
  return (
    <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-noir pb-16 pt-40 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: "radial-gradient(circle at 70% 20%, oklch(0.78 0.13 78 / 0.18), transparent 60%)" }}
      />
      <div className="relative mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-14">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-gold/60" />
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold/90">{kicker}</span>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h1
            className="font-display mt-8 max-w-5xl text-balance leading-[1.02] text-ivory"
            style={{ fontSize: "clamp(2.6rem, 7vw, 6rem)", letterSpacing: "-0.02em" }}
          >
            {title}
          </h1>
        </Reveal>
        <Reveal delay={260}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{sub}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="relative bg-background py-24">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 border-y border-border px-5 py-16 sm:flex-row sm:items-center sm:px-8 lg:px-14">
        <h3 className="font-display max-w-2xl leading-tight text-ivory" style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.5rem)" }}>
          Begin a private conversation.
        </h3>
        <Link
          to="/contact"
          className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-[11px] uppercase tracking-[0.36em] text-primary-foreground hover:bg-[oklch(0.88_0.09_85)] transition-colors"
        >
          Request Consultation <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
