import { socialLinks } from "../../socialLinks";
import SocialLink from "./SocialLink";

const contactLinks = [
  socialLinks.linkedin,
  socialLinks.email,
  socialLinks.github,
];

export default function SocialLinks() {
  return (
    <div className="mt-8 grid w-full max-w-3xl gap-4 sm:grid-cols-3">
      {contactLinks.map((socialLink) => (
        <SocialLink key={socialLink.name} {...socialLink} />
      ))}
    </div>
  );
}
