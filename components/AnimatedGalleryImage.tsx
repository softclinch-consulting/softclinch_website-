"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

type AnimatedGalleryImageProps = {
  src: string;
  alt: string;
  sizes: string;
};

export function AnimatedGalleryImage({ src, alt, sizes }: AnimatedGalleryImageProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="absolute inset-y-0 left-0"
      animate={reduceMotion ? undefined : { x: ["0%", "-47.4%", "0%"] }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      style={{ width: "190%" }}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </motion.div>
  );
}
