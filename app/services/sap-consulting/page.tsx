import { SAPConsultingServices } from '@/components/SAPConsultingServices';
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { RelatedReading } from "@/components/RelatedReading";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webpageJsonLd } from "@/lib/schema";
import { SITE_NAME } from "@/lib/site";
import { sapConsultingFaq } from "@/lib/faqs";

const canonicalPath = "/services/sap-consulting";
const title = "SAP Implementation Partner & S/4HANA Consulting | SoftClinch";
const description =
  "SAP implementation partner for mid-size companies in India: S/4HANA implementation, ECC to S/4HANA migration, rollouts and integration, led from Chennai.";

export const metadata = buildMetadata({
  title,
  description,
  ogTitle: title,
  ogDescription:
    "End-to-end SAP S/4HANA implementation, architecture design & ERP rollout services in Chennai. Talk to our senior SAP consulting practice.",
  twitterTitle: title,
  twitterDescription:
    "End-to-end SAP S/4HANA implementation, ECC migration & global rollouts from Chennai.",
  keywords: [
    "sap implementation services",
    "sap rollout partner india",
    "sap s4hana implementation consulting",
    "sap consulting services chennai",
    "enterprise sap rollout company",
    "sap process optimization",
    "sap integration consulting",
    "sap migration partner",
  ],
  canonicalPath,
});

export default function SAPConsultingPage() {
  return (
    <>
      <SeoJsonLd
        data={[
          webpageJsonLd({
            canonicalPath,
            title,
          }),
          serviceJsonLd({ canonicalPath, name: title, description }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "SAP Implementation", path: canonicalPath },
          ]),
          faqJsonLd(sapConsultingFaq),
        ]}
      />
      <SAPConsultingServices />
      <RelatedReading
        slugs={[
          "sap-ecc-end-of-maintenance-2027-india",
          "sap-joule-ai-agents-s4hana-migration-ams",
        ]}
      />
    </>
  );
}
