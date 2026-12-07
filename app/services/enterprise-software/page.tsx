import { SeoJsonLd } from "@/components/SeoJsonLd";
import { EnterpriseSoftware } from "@/components/EnterpriseSoftware";
import { RelatedReading } from "@/components/RelatedReading";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webpageJsonLd } from "@/lib/schema";

const canonicalPath = "/services/enterprise-software";
const title = "ERP & Enterprise Software Development Company | SoftClinch";
const description =
  "ERP and enterprise software development for growing companies: custom ERP, SaaS platforms, legacy application modernization and SAP integration, from Chennai.";

const enterpriseFaq = [
  {
    question: "What industries do you work with?",
    answer:
      "We work with enterprise businesses, eCommerce brands, healthcare, logistics, retail, finance, education, real estate, and SaaS startups.",
  },
  {
    question: "Do you provide AI integration services?",
    answer:
      "Yes. We provide AI integration services including chatbots, automation systems, analytics, and machine learning solutions.",
  },
  {
    question: "Can you develop custom enterprise software?",
    answer:
      "Yes. We develop enterprise-grade applications customized to your business workflows and operational requirements.",
  },
  {
    question: "Do you build scalable SaaS applications?",
    answer:
      "Yes. We develop scalable SaaS applications with multi-user architecture, analytics, and subscription systems.",
  },
];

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
          faqJsonLd(enterpriseFaq),
        ]}
      />
      <EnterpriseSoftware />
      <RelatedReading
        slugs={[
          "enterprise-digital-transformation-strategies-2026",
          "off-the-shelf-software-vs-custom-applications-2026",
        ]}
      />
    </>
  );
}
