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

interface ExperienceEntry {
  company: string;
  role: string;
  techStack: string[];
  period: string;
  content: {
    description: string;
    contributionsTitle: string;
    contributions: {
      title: string;
      description: string;
    }[];
  };
  badge?: string;
}

const experiences: ExperienceEntry[] = [
  {
    company: "Anthem",
    role: "Desenvolvedor Front-end",
    techStack: ["Next.js"],
    period: "Set 2026 - Atual",
    content: {
      description:
        "Quando o vínculo com o Pipoca Ágil terminou, o time continuou unido e decidiu criar um projeto próprio: uma plataforma de orientação de carreira, que ajuda as pessoas a definir objetivos, fazer transições e encontrar oportunidades alinhadas ao seu perfil. Sigo no frontend, trabalhando em equipe com scrum.",
      contributionsTitle: "Contribuições e aprendizados",
      contributions: [
        {
          title: "Arquitetura por features",
          description:
            "precisei pensar em como organizar um projeto em Next.js para ser fácil de se guiar, mesmo para quem está começando, e ainda escalar com o tempo. Estruturei o frontend por features com esse objetivo.",
        },
        {
          title: "Telas e formulários",
          description:
            "desenvolvi as telas de Home, Cadastro e Login, com validação feita com React Hook Form e Zod.",
        },
        {
          title: "Erros da API",
          description:
            "na integração com o backend, aprendi onde interceptar os erros que ele devolve e criei uma camada entre a interface e a lógica, para que cada parte cuide de uma coisa só.",
        },
      ],
    },
    badge: "Voluntário",
  },
  {
    company: "Pipoca Ágil",
    role: "Desenvolvedor Front-end",
    techStack: ["Angular"],
    period: "Abr 2026 - Set 2026",
    content: {
      description:
        "Entrei num time scrum que já trabalhava numa plataforma de trilhas de conhecimento para os diferentes papéis do Scrum. O contraste com meus projetos pessoais, onde eu decido tudo, foi grande: um código com anos de história que eu não escrevi, e pessoas de outras áreas no processo.",
      contributionsTitle: "Contribuições e aprendizados",
      contributions: [
        {
          title: "Angular em poucas semanas",
          description:
            "aprendi os fundamentos aproveitando o que já conhecia de React.",
        },
        {
          title: "Autenticação e segurança",
          description:
            "percebi que as mensagens de erro do login diziam exatamente quais campos estavam errados, o que abria brecha para descobrir se um usuário existia. Levei isso ao time, defendi mensagens genéricas e a mudança foi adotada. Também desenvolvi o logout, estudando como funciona a autenticação baseada em tokens.",
        },
        {
          title: "Navegação e ordenação",
          description:
            "corrigi redirecionamentos incorretos após o cadastro e adicionei uma verificação no front para que a ordem das disciplinas por nível não dependa da ordem que o backend envia. Para isso, precisei entender bem os retornos da API.",
        },
      ],
    },
    badge: "Voluntário",
  },
];

export default function Experience() {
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
        experiência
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
                      <p className="hidden md:block">{experience.period}</p>
                      <p className="text-2xl text-zinc-200">
                        {experience.company}
                      </p>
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
                  <AccordionContent
                    className={`text-zinc-400 ${poppins400.className} px-4 `}
                  >
                    <div className="flex w-full gap-4 items-baseline text-xs md:hidden">
                      <p className="md:hidden ">{experience.period}</p>
                      <p className=" md:hidden border-2 py-1 px-3 rounded-2xl border-zinc-400">
                        {experience.badge}
                      </p>
                    </div>
                    <p className="mt-2 text-base text-zinc-400">
                      {experience.content.description}
                    </p>
                    <h4 className="after:h-px after:content-[''] after:bg-zinc-700 text-zinc-500 text-sm uppercase after:flex-1 flex items-center gap-3 mt-6 mb-3">
                      {experience.content.contributionsTitle}
                    </h4>
                    <ul className="list-inside list-[square] space-y-3 marker:text-purple-700 mb-4">
                      {experience.content.contributions.map((contribution) => (
                        <li
                          key={contribution.title}
                          className="text-sm leading-[1.6]"
                        >
                          <span
                            className={`${poppins500.className} text-zinc-300`}
                          >
                            {contribution.title}:{" "}
                          </span>
                          {contribution.description}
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
