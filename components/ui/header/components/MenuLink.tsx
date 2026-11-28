import { barlow } from "../../fonts";

interface MenuLinkProps {
  href: string;
  name: string;
}

export default function MenuLink({ href, name, ...props }: MenuLinkProps) {
  return (
    <li>
      <a
        href={href}
        className={`${barlow.className} text-7xl sm:text-8xl uppercase text-white hover:opacity-80 duration-150`}
        {...props}
      >
        {name}
      </a>
    </li>
  );
}
