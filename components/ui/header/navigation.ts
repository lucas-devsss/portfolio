export interface HeaderNavigationLink {
  href: string;
  labelKey:
    | "links.aboutMe"
    | "links.experience"
    | "links.projects"
    | "links.contact";
  menuLabelKey:
    | "links.about"
    | "links.experience"
    | "links.projects"
    | "links.contact";
}

export const headerNavigationLinks: HeaderNavigationLink[] = [
  {
    href: "#about-me",
    labelKey: "links.aboutMe",
    menuLabelKey: "links.about",
  },
  {
    href: "#experience",
    labelKey: "links.experience",
    menuLabelKey: "links.experience",
  },
  {
    href: "#projects",
    labelKey: "links.projects",
    menuLabelKey: "links.projects",
  },
  {
    href: "#contact",
    labelKey: "links.contact",
    menuLabelKey: "links.contact",
  },
];
