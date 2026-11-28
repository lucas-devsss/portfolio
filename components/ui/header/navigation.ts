export interface HeaderNavigationLink {
  href: string;
  name: string;
  menuName: string;
}

export const headerNavigationLinks: HeaderNavigationLink[] = [
  {
    href: "#about-me",
    name: "Sobre mim",
    menuName: "Sobre",
  },
  {
    href: "#experience",
    name: "Experiência",
    menuName: "Experiência",
  },
  {
    href: "#projects",
    name: "Projetos",
    menuName: "Projetos",
  },
  {
    href: "#contact",
    name: "Contato",
    menuName: "Contato",
  },
];
