import { motion } from "motion/react";
import { containerVariants, itemVariants } from "../../../animations/variants";
import ProjectCard, { Project } from "./ProjectCard";
import { useTranslations } from "next-intl";

const projects: Project[] = [
  {
    id: "vaultis",
    name: "Vaultis",
    image: "/vaultis1.png",
    techs: ["React", "TypeScript", "React Router", "Tailwind CSS"],
    preview: "https://vaultis-mu.vercel.app/",
    repository: "https://github.com/lucas-devsss/Vaultis",
  },
  {
    id: "devtree",
    name: "Devtree",
    image: "/devtree.png",
    techs: ["React", "TypeScript", "Tailwind CSS"],
    preview: "https://devtrees.vercel.app/",
    repository: "https://github.com/lucas-devsss/devtree",
  },
  {
    id: "auraList",
    name: "Aura List",
    image: "/aura-list.png",
    techs: ["React", "TypeScript", "CSS"],
    preview: "https://aura-list-v2.vercel.app/",
    repository: "https://github.com/lucas-devsss/aura-list-v2",
  },
  {
    id: "barberClub",
    name: "Barber Club",
    image: "/barber-club.png",
    techs: ["HTML", "CSS", "JavaScript"],
    preview: "https://barber-club-eight.vercel.app/",
    repository: "https://github.com/lucas-devsss/barber-club",
  },
  {
    id: "projetoCamila",
    name: "Projeto Camila",
    image: "/camila.png",
    techs: ["HTML", "CSS"],
    preview: "https://projetocamila.vercel.app/",
    repository: "https://github.com/lucas-devsss/projeto-camila",
  },
];

export default function ProjectCards() {
  const t = useTranslations("Projects");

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
          <ProjectCard project={project} description={t(`items.${project.id}`)} />
        </motion.div>
      ))}
    </motion.div>
  );
}
