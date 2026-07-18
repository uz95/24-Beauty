import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-brand-soft pt-32">
      <section className="container rounded-card bg-white p-10 shadow-card">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">
          Page not found
        </p>
        <h1 className="heading-serif max-w-2xl text-4xl font-semibold text-brand-text">
          This page is not available.
        </h1>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-pill bg-brand-blue px-5 py-3 text-sm font-semibold text-white shadow-glow"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>
      </section>
    </main>
  );
}
