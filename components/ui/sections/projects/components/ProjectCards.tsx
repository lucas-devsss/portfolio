import { motion } from "motion/react";
import { containerVariants, itemVariants } from "../../../animations/variants";
import ProjectCard, { Project } from "./ProjectCard";

const projects: Project[] = [
  {
    name: "Vaultis",
    image: "/vaultis1.png",
    description:
      "SPA que consome a Akabab Superhero API para listar 731 personagens, com catálogo paginado, busca em tempo real, páginas de detalhe e um sistema de recrutamento de equipe.",
    techs: ["React", "TypeScript", "React Router", "Tailwind CSS"],
    preview: "https://vaultis-mu.vercel.app/",
    repository: "https://github.com/lucas-devsss/Vaultis",
  },
  {
    name: "Devtree",
    image: "/devtree.png",
    description:
      "Vitrine pessoal de uma página com foto, bio e links sociais. Tem modo claro e escuro com persistência via localStorage, identidade visual própria e layout totalmente responsivo.",
    techs: ["React", "TypeScript", "Tailwind CSS"],
    preview: "https://devtrees.vercel.app/",
    repository: "https://github.com/lucas-devsss/devtree",
  },
  {
    name: "Aura List",
    image: "/aura-list.png",
    description:
      "Aplicação web para organizar tarefas diárias: adicionar, editar, excluir e concluir, classificar por dificuldade e filtrar por status. Salva automaticamente via localStorage, com interface minimalista, escura e responsiva.",
    techs: ["React", "TypeScript", "CSS"],
    preview: "https://aura-list-v2.vercel.app/",
    repository: "https://github.com/lucas-devsss/aura-list-v2",
  },
  {
    name: "Barber Club",
    image: "/barber-club.png",
    description:
      "Landing page exemplar para barbearia, feita para apresentar a clientes, com design e código meus. Reúne serviços, equipe, depoimentos e contato numa interface limpa e responsiva.",
    techs: ["HTML", "CSS", "JavaScript"],
    preview: "https://barber-club-eight.vercel.app/",
    repository: "https://github.com/lucas-devsss/barber-club",
  },
  {
    name: "Projeto Camila",
    image: "/camila.png",
    description:
      "Meu primeiro projeto: uma landing page criada para simular um cenário real de portfólio web, praticando HTML semântico e CSS com Flexbox.",
    techs: ["HTML", "CSS"],
    preview: "https://projetocamila.vercel.app/",
    repository: "https://github.com/lucas-devsss/projeto-camila",
  },
];

export default function ProjectCards() {
  return (
    <motion.div
      variants={containerVariants}
      className="grid grid-cols-1 justify-center sm:grid-cols-2 lg:grid-cols-3"
    >
      {projects.map((project) => (
        <motion.div
          key={project.name}
          variants={itemVariants}
          className="h-full"
        >
          <ProjectCard project={project} />
        </motion.div>
      ))}
    </motion.div>
  );
}
