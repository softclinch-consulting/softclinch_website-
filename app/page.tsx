import { SeoJsonLd } from "@/components/SeoJsonLd";
import { Home } from "@/components/Home";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd, webpageJsonLd } from "@/lib/schema";
import { homepageFaq } from "@/lib/faqs";

const homeTitle = "SAP Consulting Services & AMS Support | SoftClinch Chennai";
const homeDescription =
  "SAP consulting services, S/4HANA implementation and SLA-based SAP AMS support from Chennai for companies across India. Book a free SAP assessment.";

export const metadata = buildMetadata({
  title: homeTitle,
  description: homeDescription,
  ogTitle: homeTitle,
  ogDescription:
    "Partner with SoftClinch for SAP S/4HANA implementation, AMS support, workflow automation & enterprise tech in Chennai. Book your consultation.",
  twitterTitle: homeTitle,
  twitterDescription:
    "Enterprise SAP S/4HANA consulting, SLA-driven AMS support & custom software systems in Chennai from SoftClinch.",
  canonicalPath: "/",
  keywords: [
    "SAP consulting Chennai",
    "SAP AMS support Chennai",
    "S/4HANA implementation",
    "SAP S/4HANA migration",
    "custom software development Chennai",
    "WhatsApp Business API Chennai",
    "SoftClinch",
  ],
});

export default function Page() {
  return (
    <>
      <SeoJsonLd
        data={[
          webpageJsonLd({
            canonicalPath: "/",
            title: homeTitle,
            description: homeDescription,
          }),
          serviceJsonLd({
            canonicalPath: "/",
            name: "SAP Consulting, AMS Support & Enterprise Software Services",
            description: homeDescription,
            serviceType: "SAP S/4HANA Implementation, SAP AMS Support, Custom Software Development, Digital Marketing",
          }),
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
          faqJsonLd(homepageFaq),
        ]}
      />
      <Home />
    </>
  );
}
