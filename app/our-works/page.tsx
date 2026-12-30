import { OurWorksStory } from "@/components/OurWorksStory";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { CustomApplicationsGallery } from "@/components/CustomApplicationsGallery";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Works | Enterprise Software, SaaS & AI Solutions | SoftClinch",
  description: "Explore SoftClinch work across SAP enterprise solutions, Inaiwazhi WhatsApp automation, custom business applications and conversational AI.",
  canonicalPath: "/our-works",
  keywords: ["SoftClinch projects", "enterprise software solutions", "custom business applications", "WhatsApp automation platform", "SAP solutions"],
});

export default function OurWorksPage() {
  return (
    <>
      <OurWorksStory />
      <ProjectsGallery />
      <CustomApplicationsGallery />
    </>
  );
}
