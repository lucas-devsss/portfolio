import { barlow, poppins300, poppins400 } from "../../fonts";
import vaultis from "/vaultis.png";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "../../badge";
import ProjectCards from "./components/ProjectCards";

export default function Projects() {
  return (
    <section className="min-h-dvh bg-[#0F0F13] py-30 border-y px-[clamp(2.5rem,10vw,10rem)] border-zinc-400">
      <h2
        className={`${barlow.className} text-7xl sm:text-8xl uppercase text-white  md:text-9xl lg:text-[156px] mb-10 `}
      >
        Projetos
      </h2>

      <ProjectCards />
    </section>
  );
}
