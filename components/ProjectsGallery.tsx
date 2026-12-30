"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { assetPath } from "@/lib/asset";

const projects = [
  {
    number: "01",
    name: "SAP Enterprise Solutions",
    category: "ENTERPRISE TECHNOLOGY  •  SAP",
    description: "SAP ECC and S/4HANA support, system remediation, integration and application management.",
    image: "/sap_consulting_hero_v2.webp",
    alt: "Enterprise system architecture visual for SAP consulting",
    href: "/services/sap-consulting",
    external: false,
  },
  {
    number: "02",
    name: "Inaiwazhi",
    category: "SAAS PRODUCT  •  WHATSAPP BUSINESS",
    description: "AI chatbot, shared team inbox, CRM and workflow automation for customer conversations.",
    image: "/images/06-whatsapp-automation.webp",
    alt: "WhatsApp customer conversation connected to order and support workflows",
    href: "https://inaiwazhi.com/",
    external: true,
  },
  {
    number: "03",
    name: "Manufacturing Business Management",
    category: "CUSTOM APPLICATION  •  MANUFACTURING",
    description: "One application connecting manufacturing, inventory, sales, employees, vendors and finance.",
    image: "/images/15-manufacturing-commerce.webp",
    alt: "Connected manufacturing, inventory, product orders and delivery workflows",
    href: "/services/custom-development",
    external: false,
  },
  {
    number: "04",
    name: "AI Voice Agent & WhatsApp Automation",
    category: "CONVERSATIONAL AI  •  AUTOMATION",
    description: "AI-assisted customer calls with follow-ups that continue through WhatsApp.",
    image: "/whatsapp_automation_hero_v2.webp",
    alt: "WhatsApp Business automation workflow connected to an AI assistant",
    href: "/services/ai-powered-business-systems",
    external: false,
  },
];

export function ProjectsGallery() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-[#F1F3F8] text-[#0B1220]">
      <div className="mx-auto max-w-[1440px] px-[5.25vw] pt-20 pb-24 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-36">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8F3424] sm:text-xs">
            SoftClinch <span className="px-2 text-[#0B1220]/35">/</span> Selected work
          </p>
          <div className="mt-5 flex items-end justify-between gap-4 border-b border-[#0B1220]/20 pb-5 sm:mt-7 sm:pb-7">
            <h2 id="projects-title" className="text-[clamp(4.25rem,14vw,12rem)] leading-[0.76] font-medium tracking-[-0.085em]">
              PROJECTS
            </h2>
            <div className="mb-1 flex shrink-0 flex-col items-end sm:mb-2">
              <span className="text-3xl font-light tabular-nums sm:text-5xl">{String(projects.length).padStart(2, "0")}</span>
              <ArrowDownRight size={32} strokeWidth={1.25} className="mt-2 sm:mt-5 sm:size-12" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:mt-14 sm:grid-cols-2 sm:gap-y-16 lg:gap-x-7 lg:gap-y-20">
          {projects.map((project, index) => {
            const media = (
              <div className="group relative aspect-[1.23] overflow-hidden rounded-[1.35rem] bg-[#D9DEE8] sm:rounded-[1.65rem]">
                <motion.div
                  initial={reduceMotion ? false : { scale: 1.07 }}
                  whileInView={reduceMotion ? undefined : { scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: index % 2 ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={assetPath(project.image)}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </motion.div>
                <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full border border-white/70 bg-white/85 text-xs font-bold tabular-nums text-[#0B1220] backdrop-blur-sm sm:left-5 sm:top-5">
                  {project.number}
                </span>
                <span className="absolute bottom-4 right-4 grid size-10 translate-y-2 place-items-center rounded-full bg-white text-[#003366] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:bottom-5 sm:right-5">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
            );

            return (
              <motion.article
                key={project.number}
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.65, delay: index % 2 ? 0.1 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0"
              >
                {project.external ? (
                  <a href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003366]">
                    {media}
                  </a>
                ) : (
                  <Link href={project.href} aria-label={`Learn about ${project.name}`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#003366]">
                    {media}
                  </Link>
                )}
                <motion.p
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  className="mt-4 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#0B1220]/65 sm:mt-5 sm:text-[10px] sm:tracking-[0.16em]"
                >
                  {project.category}
                </motion.p>
                <motion.h3
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.48, delay: 0.2 }}
                  className="mt-2 text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.02] font-medium tracking-[-0.055em]"
                >
                  {project.name}
                </motion.h3>
                <motion.p
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: 0.28 }}
                  className="mt-2 max-w-[560px] text-sm leading-relaxed text-[#263447]/80 sm:text-base"
                >
                  {project.description}
                </motion.p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
