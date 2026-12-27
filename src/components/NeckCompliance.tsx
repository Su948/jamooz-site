import Link from "next/link";

export default function NeckCompliance() {
  return <aside className="mt-6 rounded-2xl border border-violet-200 bg-violet-50 p-5 text-sm leading-6 text-zinc-700">
    <h3 className="font-bold text-violet-950">U.S. device listing</h3>
    <p className="mt-2">The FDA Class I listing under product code ISA covers qualifying massage pillows and shoulder massagers. Check the exact model and configuration before ordering. Listing does not imply FDA approval.</p>
    <Link href="/compliance" className="mt-3 inline-block font-semibold text-violet-800 underline underline-offset-4">Quality Assurance &amp; Global Compliance</Link>
  </aside>;
}
