import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Reveal } from "@/components/site/Reveal";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found — Maison Aurelle</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="relative flex min-h-[calc(100vh-120px)] items-center justify-center bg-noir px-5 py-24 sm:px-8 lg:px-14">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[10px] uppercase tracking-[0.45em] text-gold/80">404</p>
            <h1 className="font-display mt-8 text-5xl leading-tight text-ivory sm:text-6xl">The page you seek is not available.</h1>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Maison Aurelle carefully curates every story. If you believe this is an error, return to our home page or explore the portfolio.
            </p>
            <Link
              to="/"
              className="mt-10 inline-flex items-center gap-3 border border-border px-8 py-4 text-[11px] uppercase tracking-[0.36em] text-ivory transition hover:border-gold hover:text-gold"
            >
              Return Home
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
