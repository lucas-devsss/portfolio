import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { poppins300 } from "../../../fonts";

interface SocialLinkProps {
  name: string;
  href: string;
  icon: ReactNode;
}

export default function SocialLink({ name, href, icon }: SocialLinkProps) {
  const isExternal = !href.startsWith("mailto:");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className={`${poppins300.className} group flex items-center justify-between gap-5 rounded-2xl border border-zinc-800 px-6 py-5 text-zinc-200 transition-colors hover:bg-white/4`}
    >
      <span className="flex items-center gap-3">
        {icon}
        {name}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="text-purple-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150"
        size={18}
      />
    </a>
  );
}
