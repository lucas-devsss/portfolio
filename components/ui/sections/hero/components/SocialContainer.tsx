import SocialBadge from "./SocialBadge";
import { motion } from "motion/react";
import { itemVariants } from "../../../animations/variants";
import { socialLinks } from "../../socialLinks";

export default function SocialContainer() {
  return (
    <motion.div
      variants={itemVariants}
      className="flex flex-wrap justify-center gap-4"
    >
      {Object.values(socialLinks).map((socialLink) => (
        <SocialBadge key={socialLink.name} {...socialLink} />
      ))}
    </motion.div>
  );
}
