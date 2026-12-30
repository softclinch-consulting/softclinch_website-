import { buildMetadata } from "@/lib/seo";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webpageJsonLd } from "@/lib/schema";
import { CustomCommerceLanding } from "@/components/CustomCommerceLanding";
import { RelatedReading } from "@/components/RelatedReading";
import { customCommerceFaq } from "@/lib/faqs";

const title = "Ecommerce Website Development Company, Chennai | SoftClinch";
const description =
  "Ecommerce website development company in Chennai: custom and WooCommerce stores with fast checkout, payment gateways and ERP sync, for brands across India.";

export const metadata = buildMetadata({
  title,
  description,
  ogTitle: "Enterprise Custom Ecommerce Engineering | SoftClinch Chennai",
  ogDescription:
    "Build high-speed, secure e-commerce systems with integrated ERP/CRM inventory sync and payment automation. Consult our e-commerce engineers.",
  twitterTitle: title,
  twitterDescription:
    "Build headless e-commerce stores, custom checkout and ERP-connected shopping platforms in Chennai.",
  canonicalPath: "/custom-commerce-development",
  keywords: [
    "custom ecommerce development company",
    "headless ecommerce development services",
    "b2b ecommerce portal development",
    "ecommerce erp integration",
    "custom shopify development company",
    "woocommerce custom development",
    "ecommerce whatsapp automation",
    "custom commerce engineering",
  ],
});

export default function CustomCommerceDevelopmentPage() {
  return (
    <>
      <SeoJsonLd
        data={[
          webpageJsonLd({ canonicalPath: "/custom-commerce-development", title }),
          serviceJsonLd({
            canonicalPath: "/custom-commerce-development",
            name: "Custom eCommerce Development & Engineering",
            description,
            serviceType: "Headless eCommerce Development, B2B eCommerce, ERP Integration",
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Custom eCommerce Development", path: "/custom-commerce-development" },
          ]),
          faqJsonLd(customCommerceFaq),
        ]}
      />
      <CustomCommerceLanding />
      <RelatedReading
        slugs={[
          "off-the-shelf-software-vs-custom-applications-2026",
          "switching-to-ai-powered-custom-applications-2026",
        ]}
      />
    </>
  );
}
