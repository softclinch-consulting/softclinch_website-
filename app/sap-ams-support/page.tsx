import { SAPConsulting } from "@/components/SAPConsulting";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { RelatedReading } from "@/components/RelatedReading";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
  webpageJsonLd,
} from "@/lib/schema";
import { sapAmsFaq } from "@/lib/faqs";

const canonicalPath = "/sap-ams-support";
const title = "SAP AMS Support & Managed Services in India | SoftClinch";
const description =
  "Outsourced SAP AMS for S/4HANA and ECC: application management services with L1–L4 support, SLAs and one point of contact, from our Chennai team.";

export const metadata = buildMetadata({
  title,
  description,
  ogTitle: "SAP AMS & Application Management Services | SoftClinch",
  ogDescription:
    "Enterprise SAP AMS support in Chennai with guaranteed SLA response times, functional monitoring & user training. Schedule your AMS review.",
  twitterTitle: title,
  twitterDescription:
    "24x7 SLA-backed SAP AMS support, incident management & ECC/S4HANA enhancements in Chennai.",
  canonicalPath,
  keywords: [
    "SAP AMS support Chennai",
    "SAP AMS services India",
    "SAP application management services",
    "SAP support partner Chennai",
    "S/4HANA support",
    "SAP ECC support",
    "SAP L1 L2 L3 support",
  ],
});

export default function SAPAmsSupportPage() {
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
            name: "SAP AMS Support and Enterprise SAP Consulting Services",
            description,
            serviceType: "SAP Application Management Support, ERP Managed Services, S/4HANA Support",
            areaServed: [
              "Chennai",
              "Tamil Nadu",
              "Coimbatore",
              "Hosur",
              "India",
            ],
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "SAP AMS Support", path: canonicalPath },
          ]),
          faqJsonLd(sapAmsFaq),
        ]}
      />
      <SAPConsulting faqs={sapAmsFaq} />
      <RelatedReading
        slugs={[
          "what-is-sap-ams",
          "sap-ecc-end-of-maintenance-2027-india",
        ]}
      />
    </>
  );
}
