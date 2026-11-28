import { poppins300, poppins400 } from "../../fonts";

interface HeaderLinkProps {
  href: string;
  name: string;
}

export default function HeaderLink({ href, name }: HeaderLinkProps) {
  return (
    <li>
      <a
        className={`${poppins400.className} relative px-4 py-2 text-base text-zinc-500 outline-none
transition-colors duration-200
hover:text-black focus-visible:text-black
dark:text-zinc-400 dark:hover:text-white dark:focus-visible:text-white
after:absolute after:inset-x-4 after:bottom-0.75 after:h-px after:origin-right after:scale-x-0
after:bg-current after:transition-transform after:duration-300
hover:after:origin-left hover:after:scale-x-100
focus-visible:after:origin-left focus-visible:after:scale-x-100
 `}
        href={href}
      >
        {name}
      </a>
    </li>
  );
}
