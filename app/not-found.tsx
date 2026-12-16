import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <main>
      <PageHero hour={2} title="We can't find that page" description="It may have moved. The menu and booking are both still here.">
        <div className="flex flex-wrap gap-3 pb-10">
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <Link href="/services" className="btn btn-light">
            See all services
          </Link>
        </div>
      </PageHero>
    </main>
  );
}
