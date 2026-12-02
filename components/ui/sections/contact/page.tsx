"use client";

import { motion } from "motion/react";
import { containerVariants, itemVariants } from "../../animations/variants";
import { barlow, poppins400 } from "../../fonts";
import SocialLinks from "./components/SocialLinks";
import { useTranslations } from "next-intl";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <motion.section
      id="contact"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className="scroll-mt-17 bg-[#0F0F13] px-[clamp(2.5rem,10vw,10rem)] py-30 flex justify-center flex-col items-center"
    >
      <motion.h2
        variants={itemVariants}
        className={`uppercase ${barlow.className} text-center text-7xl  uppercase text-white  md:text-9xl  flex gap-8 `}
      >
        {t("title")}
      </motion.h2>
      <motion.p
        variants={itemVariants}
        className={`leading-[1.6] text-zinc-300 ${poppins400.className} mt-3`}
      >
        {t("description")}
      </motion.p>
      <SocialLinks />
    </motion.section>
  );
}
