import { DigitalMarketing } from "@/components/DigitalMarketing";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { RelatedReading } from "@/components/RelatedReading";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webpageJsonLd } from "@/lib/schema";
import { digitalMarketingFaq } from "@/lib/faqs";

const canonicalPath = "/digital-marketing";
const title = "Digital Marketing Agency & SEO Company, Chennai | SoftClinch";
const description =
  "Digital marketing agency and SEO company in Chennai for B2B leads: SEO, AI SEO (GEO and AEO), Google Ads and Meta Ads, with tracking you can verify.";

export const metadata = buildMetadata({
  title,
  description,
  ogTitle: "Data-Driven Performance Marketing & SEO Agency in Chennai",
  ogDescription:
    "Proven search visibility and lead generation strategies for enterprise tech, manufacturing and growing brands. Request your performance strategy.",
  twitterTitle: title,
  twitterDescription:
    "Data-driven SEO, Google Ads, and AI-search optimization in Chennai with SoftClinch.",
  canonicalPath,
  keywords: [
    "digital marketing agency Chennai",
    "SEO services Chennai",
    "Google Ads agency Chennai",
    "Meta Ads agency",
    "B2B lead generation",
    "GEO and AEO optimization",
  ],
});

export default function DigitalMarketingPage() {
  return (
    <>
      <SeoJsonLd
        data={[
          webpageJsonLd({
            canonicalPath,
            title,
          }),
          serviceJsonLd({
            canonicalPath,
            name: "B2B Digital Marketing, SEO & Performance Marketing Services",
            description,
            serviceType: "SEO Services, Google Ads Management, Meta Ads, B2B Performance Marketing, GEO, AEO",
            areaServed: [
              "Chennai",
              "Tamil Nadu",
              "Coimbatore",
              "Madurai",
              "Salem",
              "Hosur",
              "India",
            ],
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Digital Marketing", path: canonicalPath },
          ]),
          faqJsonLd(digitalMarketingFaq),
        ]}
      />
      <DigitalMarketing />
      <RelatedReading
        slugs={[
          "google-ai-search-seo-business-websites",
          "why-businesses-lose-leads-after-enquiries",
          "meta-ads-vs-google-ads-comparison",
        ]}
      />
    </>
  );
}
