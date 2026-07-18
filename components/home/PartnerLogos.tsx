const partners = [
  "Atlantis",
  "Five",
  "Address",
  "Bvlgari",
  "Raffles",
  "St. Regis",
  "Shangri-La",
  "One&Only",
];

export function PartnerLogos() {
  return (
    <section className="bg-white pb-14">
      <div className="container text-center">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-blue">
          Trusted by the World’s Finest
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8">
          {partners.map((partner) => (
            <div
              key={partner}
              className="flex min-h-20 items-center justify-center rounded-2xl border border-dashed border-brand-border bg-white px-3 text-center"
              title="Partner logo pending approval"
            >
              <span className="heading-serif text-lg font-semibold uppercase tracking-wide text-slate-400">
                {partner}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-brand-muted">
          Partner logo pending approval. Replace only with verified, approved partner marks.
        </p>
      </div>
    </section>
  );
}
