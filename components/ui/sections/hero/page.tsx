"use client";

import { motion } from "motion/react";
import { containerVariants, itemVariants } from "../../animations/variants";
import { barlow } from "../../fonts";
import SocialContainer from "./components/SocialContainer";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Home");
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      id="hero"
      className="scroll-mt-17 min-h-dvh flex items-center flex-col leading-44 justify-center px-[clamp(2.5rem,10vw,10rem)] gap-10"
    >
      <div>
        <motion.h1
          variants={itemVariants}
          className={`${barlow.className} uppercase flex flex-col text-center gap-5`}
        >
          <span className=" text-[clamp(8rem,15vw,17.1875rem)] leading-[0.85]">
            {t("title")}
          </span>

          <span className="flex flex-wrap justify-center items-center gap-x-[0.25em] text-[clamp(3rem,6.1vw,6.9375rem)] leading-[0.95] text-zinc-800">
            <span
              className={
                t("role").split(" ")[0] === "frontend" ? "text-purple-700" : ""
              }
            >
              {t("role").split(" ")[0]}
            </span>
            <span
              className={
                t("role").split(" ")[1] === "frontend" ? "text-purple-700" : ""
              }
            >
              {t("role").split(" ")[1]}
            </span>
          </span>
        </motion.h1>
      </div>
      <SocialContainer />
    </motion.section>
  );
}
