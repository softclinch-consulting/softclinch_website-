import Link from "next/link";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { Blog } from "@/components/Blog";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webpageJsonLd, blogCollectionJsonLd } from "@/lib/schema";
import { blogPosts } from "@/lib/blog";
import { SITE_NAME } from "@/lib/site";

const title = "SAP, AI & Tech Growth Blog | SoftClinch Insights";
const description =
  "Read expert engineering guides on SAP S/4HANA, AI chatbots, enterprise software, and SEO in Chennai. Practical playbooks for business leaders.";

export const metadata = buildMetadata({
  title,
  description,
  ogTitle: "SoftClinch Tech & Enterprise Consulting Insights",
  ogDescription:
    "In-depth articles and real-world architectures on SAP modernization, agentic AI, digital marketing, and automation. Read the latest posts.",
  twitterTitle: title,
  twitterDescription:
    "Practical engineering guides on SAP, AI chatbots, and software engineering from SoftClinch.",
  keywords: [
    "Google AI search research",
    "enterprise technology blog",
    "ai automation articles",
    "sap consulting insights",
    "custom software engineering blog",
    "b2b digital marketing guides",
    "whatsapp automation insights",
  ],
  canonicalPath: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <SeoJsonLd
        data={[
          webpageJsonLd({
            canonicalPath: "/blog",
            title,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
          blogCollectionJsonLd(blogPosts),
        ]}
      />
      <Blog />
      {/*
        The Blog component pages through posts with client-side buttons, so
        search engines only find the first few posts in the HTML. This list
        links every post in plain HTML so all of them stay crawlable.
      */}
      <section aria-labelledby="all-articles-heading" className="pb-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="all-articles-heading"
            className="text-xl sm:text-2xl font-bold font-display text-slate-900 mb-6"
          >
            All articles
          </h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {blogPosts.map((post) => (
              <li key={post.slug} className="text-sm leading-relaxed">
                <Link
                  href={`/blog/${post.slug}/`}
                  className="text-slate-700 hover:text-brand-navy hover:underline"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

