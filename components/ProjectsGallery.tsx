"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { assetPath } from "@/lib/asset";
import { LiveSitePreview } from "@/components/LiveSitePreview";
import { AnimatedGalleryImage } from "@/components/AnimatedGalleryImage";

type Project = {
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

const projects: Project[] = [
  {
    id: "menswear-store",
    number: "01",
    name: "Menswear ecommerce store",
    category: "DIGITAL COMMERCE  •  FASHION",
    description: "An online store for premium menswear, with a visual outfit-led homepage, collection browsing, shopping cart, online checkout and order tools.",
    image: "/project-covers/fashion-commerce-hero.png",
    alt: "ABYRO fashion storefront hero with a floating outfit and featured shirt",
    panImage: true,
  },
  {
    id: "grocery-store",
    number: "02",
    name: "Online grocery store",
    category: "DIGITAL COMMERCE  •  GROCERY",
    description: "A grocery ecommerce site for browsing fresh products, comparing deals, viewing delivery information and tracking orders.",
    image: "/project-covers/grocery-commerce-hero.png",
    alt: "FreshCart grocery storefront with fresh produce, delivery details and shopping navigation",
    panImage: true,
  },
  {
    id: "home-care-store",
    number: "03",
    name: "Home care ecommerce store",
    category: "DIGITAL COMMERCE  •  HOME CARE",
    description: "An online home care store pairing product-led visuals with practical shopping guidance and customer support.",
    image: "/project-covers/home-care-commerce-hero.png",
    alt: "VANTA clean-care storefront featuring a toilet cleaner bottle with splashing water",
    panImage: true,
  },
  {
    id: "used-oil-recycling",
    number: "04",
    name: "Used oil recycling company website",
    category: "INDUSTRIAL WASTE  •  USED OIL RECYCLING",
    description: "A website for a TNPCB-authorized used oil recycler, explaining collection services, compliance, service areas and how to request a pickup.",
    image: "/project-covers/greenway-used-oil.jpg",
    alt: "Used oil drums featured on the Green Way Industries website",
    previewUrl: "https://softclinch-consulting.github.io/greenway/",
  },
  {
    id: "car-key-service",
    number: "05",
    name: "Car key service website in Chennai",
    category: "AUTOMOTIVE SERVICES  •  CAR KEY PROGRAMMING",
    description: "A Nungambakkam locksmith website that helps visitors identify keys, check turnaround times and request a quote by WhatsApp.",
    image: "/project-covers/ssk-car-keys.jpg",
    alt: "Car key programming equipment and vehicle keys at SSK Keys Shop",
    previewUrl: "https://softclinch-consulting.github.io/ssk-car-key-/",
  },
  {
    id: "architectural-lighting",
    number: "06",
    name: "Architectural lighting website",
    category: "ARCHITECTURAL LIGHTING  •  DIGITAL EXPERIENCE",
    description: "A showcase for architectural LED lighting, with room inspiration, a 3D visualizer, product specifications and quote requests.",
    image: "/project-covers/ledsworld-lighting.jpg",
    alt: "Modern villa interior with architectural LED lighting by LED WORLD",
    previewUrl: "https://softclinch-consulting.github.io/ledsworld/",
  },
];

export function ProjectsGallery() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-[#F1F3F8] text-[#0B1220]">
      <div className="mx-auto max-w-[1440px] px-[5.25vw] pt-20 pb-24 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8F3424] sm:text-xs">
            SoftClinch <span className="px-2 text-[#0B1220]/35">/</span> Websites
          </p>
          <div className="mt-5 flex items-end justify-between gap-4 border-b border-[#0B1220]/20 pb-5 sm:mt-7 sm:pb-7">
            <motion.h2
              id="projects-title"
              initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.45 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(4.25rem,14vw,12rem)] leading-[0.76] font-medium tracking-[-0.085em]"
            >
              PROJECTS
            </motion.h2>
            <div className="mb-1 flex shrink-0 flex-col items-end sm:mb-2">
              <span className="text-3xl font-light tabular-nums sm:text-5xl">{String(projects.length).padStart(2, "0")}</span>
              <ArrowDownRight size={32} strokeWidth={1.25} className="mt-2 sm:mt-5 sm:size-12" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:mt-14 sm:grid-cols-2 sm:gap-y-16 lg:gap-x-7 lg:gap-y-20">
          {projects.map((project, index) => {
            const media = (
              <div
                className="group relative aspect-[1.23] overflow-hidden rounded-[1.35rem] bg-[#D9DEE8] sm:rounded-[1.65rem]"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 1.12, y: 24 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.9, delay: index % 2 ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {project.previewUrl ? (
                    <LiveSitePreview src={project.previewUrl} title={`${project.name} live website preview`} />
                  ) : project.panImage ? (
                    <AnimatedGalleryImage
                      src={assetPath(project.image)}
                      alt={project.alt}
                      sizes="(max-width: 639px) 171vw, (max-width: 1023px) 84vw, 80vw"
                    />
                  ) : (
                    <Image
                      src={assetPath(project.image)}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 42vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.055]"
                    />
                  )}
                </motion.div>
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071321]/35 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full border border-white/70 bg-white/85 text-xs font-bold tabular-nums text-[#0B1220] backdrop-blur-sm sm:left-5 sm:top-5">
                  {project.number}
                </span>
              </div>
            );

            return (
              <motion.article
                key={project.number}
                id={`${project.id}-gallery`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index % 2 ? 0.1 : 0, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0"
              >
                {media}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  className="mt-4 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#0B1220]/65 sm:mt-5 sm:text-[10px] sm:tracking-[0.16em]"
                >
                  {project.category}
                </motion.p>
                <motion.h3
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.48, delay: 0.2 }}
                  className="mt-2 text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.02] font-medium tracking-[-0.055em]"
                >
                  {project.name}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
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
