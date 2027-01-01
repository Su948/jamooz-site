import { usbPost } from "@/lib/usb-guide";
import { neckPost } from "@/lib/neck-guide";
import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts, formatPostDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Massage Device Sourcing Blog | JAMOOZ",
  description:
    "Practical sourcing guides for private-label buyers comparing massage device samples, reviewing specifications and preparing purchase orders.",
  alternates: { canonical: "/blog" },
  robots: { index: true, follow: true },
};

export default function BlogIndexPage() {
  return (
    <main className="bg-[#fbfcfe] px-5 py-16 text-[#17243a] sm:py-20">
      <div className="mx-auto w-full max-w-[840px]">
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#315b8d]">JAMOOZ Blog</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Massage device sourcing</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[#546379]">
          Field notes from our engineering team on comparing samples, checking specifications and preparing purchase
          orders.
        </p>

        <div className="mt-10 grid gap-5">
          {[usbPost, neckPost, ...blogPosts].map((post) => (
            <article key={post.slug} className="rounded-3xl border border-[#d4dde8] bg-white p-7 sm:p-9">
              <p className="text-sm text-[#315b8d]">
                {post.category} · <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-[28px]">
                <Link className="hover:underline" href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 leading-7 text-[#546379]">{post.description}</p>
              <Link
                className="mt-6 inline-block font-semibold text-[#244f82] underline decoration-[#9fb6d0] underline-offset-4 transition hover:text-[#193d69]"
                href={`/blog/${post.slug}`}
              >
                Read the sourcing guide →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
