import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";

export const socialLinks = {
  linkedin: {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/lucas-devsss/",
    icon: <IconBrandLinkedin size={24} aria-hidden="true" />,
  },
  instagram: {
    name: "Instagram",
    href: "https://www.instagram.com/lucas.devss/",
    icon: <IconBrandInstagram size={24} aria-hidden="true" />,
  },
  github: {
    name: "GitHub",
    href: "https://github.com/lucas-devsss",
    icon: <IconBrandGithub size={24} aria-hidden="true" />,
  },
  email: {
    name: "Email",
    href: "mailto:caiosoftwaredev@gmail.com",
    icon: <IconMail size={24} aria-hidden="true" />,
  },
};
