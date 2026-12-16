import Link from "next/link";

export function LocationChips({ locations }: { locations: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {locations.map((location) => (
        <li key={location}>
          <Link
            href={`/book?area=${encodeURIComponent(location)}`}
            className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-ink/25 px-5 font-medium transition-colors hover:border-ink hover:bg-ink hover:text-white"
          >
            {location}
          </Link>
        </li>
      ))}
    </ul>
  );
}
