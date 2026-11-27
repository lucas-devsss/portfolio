import { motion } from "motion/react";
import { containerVariants, itemVariants } from "../../../animations/variants";
import { socialLinks } from "../../socialLinks";
import SocialLink from "./SocialLink";

const contactLinks = [
  socialLinks.linkedin,
  socialLinks.email,
  socialLinks.github,
];

export default function SocialLinks() {
  return (
    <motion.div
      variants={containerVariants}
      className="mt-8 grid w-full max-w-3xl gap-4 sm:grid-cols-3"
    >
      {contactLinks.map((socialLink) => (
        <motion.div key={socialLink.name} variants={itemVariants}>
          <SocialLink {...socialLink} />
        </motion.div>
      ))}
    </motion.div>
  );
}
