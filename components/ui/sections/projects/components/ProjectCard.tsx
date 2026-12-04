import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { barlow, poppins300, poppins400 } from "../../../fonts";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTranslations } from "next-intl";

export interface Project {
  id: string;
  name: string;
  image: string | null;
  techs: string[];
  preview: string | null;
  repository: string | null;
}

interface ProjectCardProps {
  project: Project;
  description: string;
}

export default function ProjectCard({
  project,
  description,
}: ProjectCardProps) {
  const t = useTranslations("Projects");
  const links = [
    { key: "liveSite", label: t("liveSite"), href: project.preview },
    { key: "repository", label: t("repository"), href: project.repository },
  ].filter(
    (
      link,
    ): link is {
      key: "liveSite" | "repository";
      label: string;
      href: string;
    } => Boolean(link.href),
  );

  return (
    <Card className="mx-auto h-full w-full rounded-none border border-zinc-800 bg-[#0f0f13] pt-9 transition-colors px-5 hover:bg-white/2 flex flex-col justify-between">
      <CardHeader className="flex flex-col h-full">
        {project.image ? (
          <Image
            src={project.image}
            className="mb-7 aspect-16/10 rounded-2xl border-2 border-[#26262e] object-cover object-top"
            width={1905}
            height={880}
            alt={t("previewAlt", { name: project.name })}
          />
        ) : (
          <div
            role="img"
            aria-label={t("previewUnavailable", { name: project.name })}
            className="mb-7 flex aspect-16/10 items-center justify-center rounded-2xl border-2 border-[#26262e] bg-zinc-900"
          >
            <span className={`${barlow.className} text-3xl text-zinc-600`}>
              {project.name}
            </span>
          </div>
        )}

        <CardTitle
          className={`${barlow.className} mb-2.5 text-4xl leading-none text-zinc-100 self-start`}
        >
          {project.name}
        </CardTitle>
        <CardDescription
          className={`${poppins300.className} mb-5 text-base leading-[1.6] text-zinc-300`}
        >
          {description}
        </CardDescription>

        <div className="flex flex-wrap gap-x-2 gap-y-3 mt-auto ">
          {project.techs.map((tech) => (
            <Badge
              key={tech}
              className={`${poppins300.className} border-zinc-700 py-1.5 px-3.5 text-sm`}
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardHeader>

      {links.length > 0 && (
        <CardFooter className="flex gap-4 min-h-11 items-center rounded-none border-t-zinc-800 bg-transparent py-6 ">
          {links.map(({ key, label, href }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`${poppins400.className} group flex items-center gap-1 border-b border-transparent text-sm text-zinc-100 transition-all hover:border-b-zinc-100               ${key === "repository" ? "text-zinc-400 hover:text-zinc-100" : ""}`}
            >
              {label}
              <ArrowUpRight
                className="text-purple-700 duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                size={12}
                strokeWidth={2.5}
              />
            </a>
          ))}
        </CardFooter>
      )}
    </Card>
  );
}
