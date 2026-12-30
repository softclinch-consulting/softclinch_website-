import { SeoJsonLd } from "@/components/SeoJsonLd";
import { EnterpriseSoftware } from "@/components/EnterpriseSoftware";
import { RelatedReading } from "@/components/RelatedReading";
import { buildMetadata } from "@/lib/seo";
import { enterpriseSoftwareFaq } from "@/lib/faqs";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webpageJsonLd } from "@/lib/schema";

const canonicalPath = "/services/enterprise-software";
const title = "ERP & Enterprise Software Development Company | SoftClinch";
const description =
  "ERP and enterprise software development for growing companies: custom ERP, SaaS platforms, legacy application modernization and SAP integration, from Chennai.";


export const metadata = buildMetadata({
  title,
  description,
  ogTitle: "Secure Scalable Enterprise Software Engineering | Chennai",
  ogDescription:
    "Custom enterprise platforms, microservices architecture, and legacy modernization engineered for high availability. Schedule an architect call.",
  twitterTitle: title,
  twitterDescription:
    "Modernize enterprise infrastructure with custom software and cloud systems in Chennai.",
  canonicalPath,
  keywords: [
    "enterprise software development Chennai",
    "enterprise application development",
    "ERP integration",
    "legacy system modernization",
    "SaaS development",
    "cloud-native applications",
  ],
});

export default function EnterpriseSoftwarePage() {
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
            name: "AI-Powered Enterprise & eCommerce Application Development",
            description,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Enterprise Software", path: canonicalPath },
          ]),
          faqJsonLd(enterpriseSoftwareFaq),
        ]}
      />
      <EnterpriseSoftware />
      <RelatedReading
        slugs={[
          "custom-erp-vs-off-the-shelf-erp-india",
          "off-the-shelf-software-vs-custom-applications-2026",
        ]}
      />
    </>
  );
}
