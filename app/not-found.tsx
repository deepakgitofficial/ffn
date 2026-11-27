import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0F7FC] text-[#023e8a]">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#001d3d]">
        Page Not Found
      </h1>
      <p className="mt-3 text-base text-[#667085]">
        The financial category, product listing, or guide you requested could not
        be found.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#023e8a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#001d3d]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>
        <Link
          href="/credit-cards"
          className="rounded-xl border border-[#E5EAF2] bg-white px-5 py-2.5 text-sm font-semibold text-[#001d3d] hover:border-[#00b4d8]"
        >
          Explore Credit Cards
        </Link>
      </div>
    </div>
  );
}
