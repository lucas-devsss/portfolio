"use client";

import { motion } from "motion/react";
import { containerVariants, itemVariants } from "../../animations/variants";
import { barlow, poppins300, poppins500 } from "../../fonts";
import SkillsList from "./components/SkillsList";
import { useTranslations } from "next-intl";

export default function AboutMe() {
  const t = useTranslations("AboutMe");

  return (
    <section
      id="about-me"
      className="scroll-mt-17 border-b border-zinc-700 bg-[#0F0F13] dark px-[clamp(2.5rem,10vw,10rem)] py-30"
    >
      <div className="grid items-end md:grid-cols-[0.7fr_1fr] gap-y-10 pb-15">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="md:row-span-2 md:self-start md:sticky top-0"
        >
          <motion.h2
            variants={itemVariants}
            className={`${barlow.className} text-8xl uppercase text-white  md:text-9xl lg:text-[156px]`}
          >
            <span className="block">{t("title.about")}</span>

            <span className="flex items-end">
              <span>{t("title.me")}</span>
              <span className="mb-4 ml-2 size-4 bg-purple-700" />
            </span>
          </motion.h2>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className={`text-zinc-200 ${poppins300.className} mt-10 md:mt-0 flex flex-col gap-5 justify-self-start`}
        >
          <motion.h3
            variants={itemVariants}
            className="after:h-px after:content-[''] after:bg-zinc-700 text-zinc-400 text-sm uppercase after:flex-1 flex items-center gap-3"
          >
            {t("text.work")}
          </motion.h3>
          <motion.p
            variants={itemVariants}
            className="text-[clamp(1.35rem,2.4vw,1.9rem)]"
          >
            {t("text.paragraph1")}
          </motion.p>
          <motion.p variants={itemVariants} className="text-lg">
            {t("text.paragraph2")}
          </motion.p>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className={`text-zinc-200 ${poppins300.className} mt-10 md:mt-0 text-lg flex flex-col gap-5`}
        >
          <motion.h3
            variants={itemVariants}
            className="after:h-px after:content-[''] after:bg-zinc-700 text-zinc-500 text-sm uppercase after:flex-1 flex items-center gap-3"
          >
            {t("text.beyondWork")}
          </motion.h3>
          <motion.p variants={itemVariants} className="text-zinc-400">
            {t("text.paragraph3")}
          </motion.p>
          <motion.p variants={itemVariants} className="text-zinc-400">
            {t("text.paragraph4")}
          </motion.p>
        </motion.div>
      </div>
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="md:col-span-2 flex flex-col gap-8"
      >
        <motion.h3
          variants={itemVariants}
          className={`${poppins500.className} after:h-px after:content-[''] after:bg-zinc-700 text-zinc-400 text-lg uppercase after:flex-1 flex items-center gap-3`}
        >
          skills
        </motion.h3>
        <SkillsList />
      </motion.section>
    </section>
  );
}
