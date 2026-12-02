"use client";

import { motion } from "motion/react";
import { containerVariants, itemVariants } from "../../animations/variants";
import { barlow } from "../../fonts";
import ProjectCards from "./components/ProjectCards";
import { useTranslations } from "next-intl";

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <motion.section
      id="projects"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="scroll-mt-17 min-h-dvh border-b border-zinc-700 bg-[#0F0F13] py-30 px-[clamp(2.5rem,10vw,10rem)]"
    >
      <motion.h2
        variants={itemVariants}
        className={`${barlow.className} mb-10 flex items-end gap-2 text-7xl uppercase text-white sm:text-8xl md:text-9xl lg:text-[156px]`}
      >
        {t("title")}
        <span aria-hidden="true" className="mb-4 size-4 bg-purple-700" />
      </motion.h2>

      <ProjectCards />
    </motion.section>
  );
}
