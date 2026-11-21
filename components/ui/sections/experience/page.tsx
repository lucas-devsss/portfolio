import { barlow, poppins400 } from "../../fonts";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ExperienceEntry {
  company: string;
  role: string;
  techStack: string[];
  period: string;
  content: string | string[];
  badge?: string;
}

const experiences: ExperienceEntry[] = [
  {
    company: "Anthem",
    role: "Desenvolvedor Front-end",
    techStack: ["Next.js"],
    period: "Set 2026 - Atual",
    content: [
      "Contribuo com o desenvolvimento do frontend do Anthem, um guia de carreiras voluntário desenvolvido em equipe.",
      "A experiência também envolve colaborar com outros desenvolvedores e outras áreas, trabalhar com integrações e acompanhar os desafios da construção de um projeto.",
    ],
    badge: "Voluntário",
  },
  {
    company: "Pipoca Ágil",
    role: "Desenvolvedor Front-end",
    techStack: ["Angular"],
    period: "Abr 2026 - Set 2026",
    content: [
      "Contribuo com o desenvolvimento do frontend do Anthem, um guia de carreiras voluntário desenvolvido em equipe.",
      "A experiência também envolve colaborar com outros desenvolvedores e outras áreas, trabalhar com integrações e acompanhar os desafios da construção de um projeto.",
    ],
    badge: "Voluntário",
  },
];

export default function Experience() {
  return (
    <section className="min-h-dvh bg-[#0F0F13] py-30 border-y  px-[clamp(2.5rem,10vw,10rem)] border-zinc-400">
      <h2
        className={`${barlow.className} text-7xl sm:text-8xl uppercase text-white  md:text-9xl lg:text-[156px] mb-10 `}
      >
        experiência
      </h2>
      <Accordion
        defaultValue={experiences[0] ? [`${experiences[0].company}-0`] : []}
        className="border-t border-zinc-700"
      >
        {experiences.map((experience, index) => {
          const value = `${experience.company}-${index}`;
          const paragraphs = Array.isArray(experience.content)
            ? experience.content
            : [experience.content];

          return (
            <AccordionItem
              key={value}
              value={value}
              className={"border-b border-zinc-700"}
            >
              <AccordionTrigger
                className={`hover:bg-zinc-900 px-4 py-10 ${poppins400.className} items-center hover:rounded-none`}
              >
                <div className="w-full grid md:grid-cols-[0.3fr_0.5fr_0.5fr_0.2fr] text-base md:justify-center items-center text-zinc-400">
                  <p className="hidden md:block">{experience.period}</p>
                  <p className="text-2xl text-zinc-200">{experience.company}</p>
                  <p className="text-zinc-200 text-lg">
                    {experience.role} | {experience.techStack.join(" - ")}
                  </p>
                  {experience.badge && (
                    <p className="hidden md:block justify-self-center border-2 py-1 px-3 rounded-2xl border-zinc-400">
                      {experience.badge}
                    </p>
                  )}
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </section>
  );
}
