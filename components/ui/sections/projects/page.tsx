"use client";

import { motion } from "motion/react";
import { containerVariants, itemVariants } from "../../animations/variants";
import { barlow } from "../../fonts";
import ProjectCards from "./components/ProjectCards";

export default function Projects() {
  return (
    <motion.section
      id="projects"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="scroll-mt-17 min-h-dvh bg-[#0F0F13] py-30 border-y px-[clamp(2.5rem,10vw,10rem)] border-zinc-400"
    >
      <motion.h2
        variants={itemVariants}
        className={`${barlow.className} text-7xl sm:text-8xl uppercase text-white  md:text-9xl lg:text-[156px] mb-10 `}
      >
        Projetos
      </motion.h2>

      <ProjectCards />
    </motion.section>
  );
}
