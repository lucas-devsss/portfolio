"use client";

import { motion } from "motion/react";
import { containerVariants, itemVariants } from "../../animations/variants";
import { barlow, poppins400, poppins500 } from "../../fonts";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslations } from "next-intl";

interface ExperienceEntry {
  id: "anthem" | "pipocaAgil";
  company: string;
  techStack: string[];
  contributionIds: string[];
}

const experiences: ExperienceEntry[] = [
  {
    id: "anthem",
    company: "Anthem",
    techStack: ["Next.js"],
    contributionIds: ["architecture", "screensForms", "apiErrors"],
  },
  {
    id: "pipocaAgil",
    company: "Pipoca Ágil",
    techStack: ["Angular"],
    contributionIds: ["angular", "authenticationSecurity", "navigationSorting"],
  },
];

export default function Experience() {
  const t = useTranslations("Experience");

  return (
    <motion.section
      id="experience"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className="scroll-mt-17 min-h-dvh border-b border-zinc-700 bg-[#0F0F13] py-30 px-[clamp(2.5rem,10vw,10rem)]"
    >
      <motion.h2
        variants={itemVariants}
        className={`${barlow.className} mb-10 flex items-end gap-2 text-7xl uppercase text-white sm:text-8xl md:text-9xl lg:text-[156px]`}
      >
        {t("title")}
        <span aria-hidden="true" className="mb-4 size-4 bg-purple-700" />
      </motion.h2>
      <motion.div variants={containerVariants}>
        <Accordion className="border-t border-zinc-700">
          {experiences.map((experience, index) => {
            const value = `${experience.company}-${index}`;

            return (
              <motion.div key={value} variants={itemVariants}>
                <AccordionItem
                  value={value}
                  className={"border-b border-zinc-700"}
                >
                  <AccordionTrigger
                    className={`hover:bg-zinc-900 px-4 py-10 ${poppins400.className} items-center hover:rounded-none`}
                  >
                    <div className="w-full grid md:grid-cols-[0.3fr_0.5fr_0.5fr_0.2fr] text-base md:justify-center items-center text-zinc-400">
                      <p className="hidden md:block">
                        {t(`entries.${experience.id}.period`)}
                      </p>
                      <p className="text-2xl text-zinc-200">
                        {experience.company}
                      </p>
                      <p className="text-zinc-200 text-lg">
                        {t(`entries.${experience.id}.role`)} |{" "}
                        {experience.techStack.join(" - ")}
                      </p>
                      <p className="hidden md:block justify-self-center border-2 py-1 px-3 rounded-2xl border-zinc-400">
                        {t(`entries.${experience.id}.badge`)}
                      </p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent
                    className={`text-zinc-400 ${poppins400.className} px-4 `}
                  >
                    <div className="flex w-full gap-4 items-baseline text-xs md:hidden">
                      <p className="md:hidden ">
                        {t(`entries.${experience.id}.period`)}
                      </p>
                      <p className=" md:hidden border-2 py-1 px-3 rounded-2xl border-zinc-400">
                        {t(`entries.${experience.id}.badge`)}
                      </p>
                    </div>
                    <p className="mt-2 text-base text-zinc-400">
                      {t(`entries.${experience.id}.description`)}
                    </p>
                    <h4 className="after:h-px after:content-[''] after:bg-zinc-700 text-zinc-500 text-sm uppercase after:flex-1 flex items-center gap-3 mt-6 mb-3">
                      {t(`entries.${experience.id}.contributionsTitle`)}
                    </h4>
                    <ul className="list-inside list-[square] space-y-3 marker:text-purple-700 mb-4">
                      {experience.contributionIds.map((contributionId) => (
                        <li
                          key={contributionId}
                          className="text-sm leading-[1.6]"
                        >
                          <span
                            className={`${poppins500.className} text-zinc-300`}
                          >
                            {t(
                              `entries.${experience.id}.contributions.${contributionId}.title`,
                            )}
                            :{" "}
                          </span>
                          {t(
                            `entries.${experience.id}.contributions.${contributionId}.description`,
                          )}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            );
          })}
        </Accordion>
      </motion.div>
    </motion.section>
  );
}
