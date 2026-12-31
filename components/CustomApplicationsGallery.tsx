"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { assetPath } from "@/lib/asset";
import { LiveSitePreview } from "@/components/LiveSitePreview";
import { AnimatedGalleryImage } from "@/components/AnimatedGalleryImage";

type Application = {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  previewUrl?: string;
  panImage?: boolean;
};

const applications: Application[] = [
  {
    id: "sap-support-desk",
    number: "01",
    name: "SAP support help desk",
    category: "SAP SUPPORT PLATFORM",
    description: "A support portal for SAP incidents, consultant workflows and service levels, with customer access, SLA alerts, engineer workload views and a searchable knowledge base.",
    image: "/sap_consulting_hero_v2.webp",
    alt: "SAP support project visual",
    previewUrl: "https://softclinch-consulting.github.io/sap-/",
  },
  {
    id: "inaiwazhi",
    number: "02",
    name: "Inaiwazhi",
    category: "WHATSAPP BUSINESS SAAS",
    description: "A WhatsApp Business API platform with a shared inbox, approved-template campaigns, chatbot and workflow automation, contact management and message reports.",
    image: "/project-covers/inaiwazhi-dashboard.png",
    alt: "Inaiwazhi dashboard showing message, delivery, engagement and contact metrics",
    panImage: true,
  },
  {
    id: "electrical-ordering",
    number: "03",
    name: "B2B electrical ordering platform",
    category: "B2B ELECTRICAL COMMERCE",
    description: "An ordering and operations platform connecting electrical suppliers, customers and admins, from bulk quotations and stock checks through fulfilment and delivery.",
    image: "/project-covers/electric-b2b.svg",
    alt: "Custom electrical B2B ordering and operations dashboard illustration",
    previewUrl: "https://softclinch-consulting.github.io/ELECTRIC/",
  },
  {
    id: "tyre-workshop",
    number: "04",
    name: "Tyre workshop management system",
    category: "TYRE WORKSHOP OPERATIONS",
    description: "A tyre-tracking workflow from pickup to production, with gate-count checks, mismatch investigation, quality checks and SAP synchronization.",
    image: "/project-covers/tvs-tread.svg",
    alt: "TVS Tread tyre workshop workflow and casing traceability dashboard illustration",
    previewUrl: "https://softclinch-consulting.github.io/tvs-2-/",
  },
];

export function CustomApplicationsGallery() {
  return (
    <section id="custom-applications" aria-labelledby="custom-applications-title" className="bg-[#F1F3F8] text-[#0B1220]">
      <div className="mx-auto max-w-[1440px] px-[5.25vw] pt-20 pb-12 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8F3424] sm:text-xs">
            SoftClinch <span className="px-2 text-[#0B1220]/35">/</span> Custom applications
          </p>
          <div className="mt-5 flex items-end justify-between gap-4 border-b border-[#0B1220]/20 pb-5 sm:mt-7 sm:pb-7">
            <h2 id="custom-applications-title" style={{ fontSize: "clamp(3.4rem, 12.2vw, 10rem)" }} className="min-w-0 leading-[0.76] font-medium tracking-[-0.085em]">
              CUSTOM<br />APPLICATIONS
            </h2>
            <div className="mb-1 flex shrink-0 flex-col items-end sm:mb-2">
              <span className="text-3xl font-light tabular-nums sm:text-5xl">{String(applications.length).padStart(2, "0")}</span>
              <ArrowDownRight size={32} strokeWidth={1.25} className="mt-2 sm:mt-5 sm:size-12" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:mt-14 sm:grid-cols-2 sm:gap-y-16 lg:gap-x-7 lg:gap-y-20">
          {applications.map((application, index) => (
            <motion.article
              key={application.number}
              id={`${application.id}-gallery`}
              initial={{ opacity: 0, y: 38, rotateX: index % 2 === 0 ? 4 : -4 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="min-w-0"
            >
                <div className="group relative aspect-[1.23] overflow-hidden rounded-[1.35rem] bg-[#D9DEE8] sm:rounded-[1.65rem]">
                  <motion.div
                    initial={{ opacity: 0, scale: 1.1, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ duration: 0.85, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    {application.previewUrl ? (
                      <LiveSitePreview src={application.previewUrl} title={`${application.name} live application preview`} interactive />
                    ) : application.panImage ? (
                      <AnimatedGalleryImage
                        src={assetPath(application.image)}
                        alt={application.alt}
                        sizes="(max-width: 639px) 171vw, (max-width: 1023px) 84vw, 80vw"
                      />
                    ) : (
                      <Image
                        src={assetPath(application.image)}
                        alt={application.alt}
                        fill
                        sizes="(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 42vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                    )}
                  </motion.div>
                  <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071321]/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full border border-white/70 bg-white/85 text-xs font-bold tabular-nums text-[#0B1220] backdrop-blur-sm sm:left-5 sm:top-5">
                    {application.number}
                  </span>
                </div>
              <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#0B1220]/65 sm:mt-5 sm:text-[10px] sm:tracking-[0.16em]">
                {application.category}
              </p>
              <h3 className="mt-2 text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.02] font-medium tracking-[-0.055em]">
                {application.name}
              </h3>
              <p className="mt-2 max-w-[560px] text-sm leading-relaxed text-[#263447]/80 sm:text-base">
                {application.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
