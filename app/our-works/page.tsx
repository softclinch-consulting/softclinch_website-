import { OurWorksStory } from "@/components/OurWorksStory";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { CustomApplicationsGallery } from "@/components/CustomApplicationsGallery";
import {
  OurWorksContact,
  OurWorksFaq,
  OUR_WORKS_FAQS,
} from "@/components/OurWorksFooter";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, webpageJsonLd } from "@/lib/schema";
import { getSiteUrl } from "@/lib/site";

const title = "Custom Software & Ecommerce Projects, Chennai | SoftClinch";
const description =
  "See ten projects from SoftClinch, a custom software development company in Chennai: ecommerce websites, business apps, SAP support and WhatsApp API.";
const siteUrl = getSiteUrl();
const canonicalUrl = `${siteUrl}/our-works/`;
const keywords = [
  "custom software development company",
  "ecommerce website development Chennai",
  "custom software development services",
  "custom ERP software development",
  "ecommerce website development India",
  "WhatsApp Business API India",
  "SAP AMS support",
];

export const metadata = buildMetadata({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  twitterTitle: title,
  twitterDescription: description,
  canonicalPath: "/our-works",
  keywords,
});

export default function OurWorksPage() {
  return (
    <>
      <SeoJsonLd
        data={[
          webpageJsonLd({
            canonicalPath: "/our-works",
            title,
            description,
            keywords,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Our Works", path: "/our-works" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${canonicalUrl}#collection`,
            url: canonicalUrl,
            name: title,
            description,
            inLanguage: "en-IN",
            about: { "@id": `${siteUrl}/#organization` },
            mainEntity: {
              "@type": "ItemList",
              name: "SoftClinch software and ecommerce projects",
              numberOfItems: 10,
              itemListElement: [
                ["SAP support help desk", "sap-support-desk"],
                ["Inaiwazhi: WhatsApp Business API platform", "inaiwazhi"],
                ["B2B electrical ordering platform", "electrical-ordering"],
                ["Tyre workshop management system", "tyre-workshop"],
                ["Menswear ecommerce store", "menswear-store"],
                ["Online grocery store", "grocery-store"],
                ["Home care ecommerce store", "home-care-store"],
                ["Used oil recycling company website", "used-oil-recycling"],
                ["Car key service website in Chennai", "car-key-service"],
                ["Architectural lighting website", "architectural-lighting"],
              ].map(([name, id], index) => ({
                "@type": "ListItem",
                position: index + 1,
                name,
                url: `${canonicalUrl}#${id}-gallery`,
              })),
            },
          },
          faqJsonLd(OUR_WORKS_FAQS),
        ]}
      />
      <OurWorksStory />
      <ProjectsGallery />
      <CustomApplicationsGallery />
      <OurWorksContact />
      <OurWorksFaq />
    </>
  );
}
