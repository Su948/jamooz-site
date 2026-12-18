import Link from "next/link";

export const metadata = {
  title: "Massage Device Sourcing Blog | JAMOOZ",
  description: "Practical advice for private-label buyers comparing massage device samples, reviewing specifications and preparing purchase orders.",
  alternates: { canonical: "/blog" },
  robots: { index: true, follow: true },
};

export default function Blog() {
  return (
    <main className="bg-[#f4f8fc] px-5 py-20 text-[#17243a]">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-bold uppercase tracking-widest text-[#315b8d]">JAMOOZ Blog</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Massage device sourcing</h1>
        <article className="mt-10 rounded-3xl border border-[#d4dde8] bg-white p-7 sm:p-10">
          <p className="text-sm text-[#315b8d]">Scalp care · <time dateTime="2026-12-18">18 December 2026</time></p>
          <h2 className="my-4 text-2xl font-semibold sm:text-3xl">
            <Link className="hover:underline" href="/blog/scalp-massager-hair-tangle-test">Will a rotating scalp massager tangle hair?</Link>
          </h2>
          <p className="leading-7 text-[#546379]">Compare two samples on matching hair swatches, spot where strands catch and write a release check into your purchase order.</p>
          <Link className="mt-6 inline-block font-semibold text-[#315b8d] underline" href="/blog/scalp-massager-hair-tangle-test">Read the sample checklist →</Link>
        </article>
      </div>
    </main>
  );
}
