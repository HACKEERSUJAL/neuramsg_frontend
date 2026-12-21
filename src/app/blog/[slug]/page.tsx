import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/shared/PageSkeleton";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts, type Block } from "@/data/blog";
import { site } from "@/config/site";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/shared/PageHero";
import { WhatsAppButton } from "@/components/ui/Button";


export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const meta = pageMetadata({
    title: `${post.metaTitle} | NeuraMsg`,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
  });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date, images: [post.cover.src] },
  };
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return <h2 key={i}>{b.text}</h2>;
    case "ul":
      return (
        <ul key={i}>
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i}>
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div key={i} className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                {b.head.map((h, j) => (
                  <th key={j}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, j) => (
                <tr key={j}>
                  {r.map((c, k) => (
                    <td key={k}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note":
      return (
        <p key={i} className="rounded-2xl border-l-4 border-marigold bg-paper-2 p-4 text-[15px]">
          {b.text}
        </p>
      );
    default:
      return <p key={i}>{b.text}</p>;
  }
}

// params are read inside <Suspense> so the App Shell stays shareable across links (instant navigations).
export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PostPageContent params={params} />
    </Suspense>
  );
}

async function PostPageContent({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const ctaAt = Math.floor(post.body.length * 0.6);
  const related = posts.filter((p) => p.slug !== post.slug);

  return (
    <article className="pb-24 pt-10 md:pb-32 md:pt-14">
      <div className="container-x">
        <div className="mx-auto max-w-[760px]">
          <Breadcrumbs
            items={[
              { name: "Blog", path: "/blog" },
              { name: post.metaTitle, path: `/blog/${post.slug}` },
            ]}
          />
          <h1 className="text-[clamp(2rem,4.4vw,3.25rem)] font-bold leading-[1.08] tracking-tight [font-variation-settings:'wdth'_90]">
            {post.title}
          </h1>
          <p className="mt-5 font-mono text-[12px] text-muted">
            {fmt(post.date)} · {post.readMins} min read · By the NeuraMsg team
          </p>
        </div>

        <div className="relative mx-auto mt-10 aspect-[16/8] max-w-[1080px] overflow-hidden rounded-[var(--radius-media)]">
          <Image quality={85} src={post.cover.src} alt={post.cover.alt} fill priority sizes="(min-width: 1080px) 1080px, 100vw" className="object-cover" />
        </div>

        <div className="prose-nm mx-auto mt-12 max-w-[720px]">
          {post.body.slice(0, ctaAt).map(renderBlock)}
          <aside className="not-prose my-10 rounded-[var(--radius-card)] bg-ink p-7 text-paper on-night">
            <p className="text-xl font-semibold">See it with your own customer list.</p>
            <p className="mt-2 text-on-night-muted">A 20-minute demo on WhatsApp, set up around your business.</p>
            <WhatsAppButton variant="on-night" className="mt-5" />
          </aside>
          {post.body.slice(ctaAt).map((b, i) => renderBlock(b, i + ctaAt))}
        </div>

        <nav aria-label="More articles" className="mx-auto mt-16 max-w-[720px] border-t border-line pt-10">
          <p className="mono-label mb-4 text-muted">Keep reading</p>
          <ul className="space-y-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="text-lg font-semibold hover:text-vermilion-strong hover:underline hover:underline-offset-4">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          image: `${site.url}${post.cover.src}`,
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: {
            "@type": "Organization",
            name: site.name,
            logo: { "@type": "ImageObject", url: `${site.url}/brand/neuramsg-app-512.png` },
          },
        }}
      />
    </article>
  );
}
