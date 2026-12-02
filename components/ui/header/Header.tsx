"use client";

import { ArrowUpRight } from "lucide-react";
import HeaderLink from "./components/HeaderLink";
import { barlow, poppins500 } from "../fonts";
import HamburguerMenu from "./components/HamburguerMenu";
import { headerNavigationLinks } from "./navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { LanguageSwitcher } from "./components/i18nButton";
import { useTranslations } from "next-intl";

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const t = useTranslations("Header");

  useMotionValueEvent(scrollY, "change", (current) => {
    if (headerRef.current?.contains(document.activeElement)) {
      setHidden(false);
      return;
    }

    const previous = scrollY.getPrevious() ?? 0;
    if (current > previous && current > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Quando a Hero sai da área do header, ativa o modo dark
        setIsDark(!entry.isIntersecting);
      },
      {
        // 64px = altura do header (h-16). Ajuste se mudar a altura.
        rootMargin: "-64px 0px 0px 0px",
        threshold: 0,
      },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      ref={headerRef}
      onFocusCapture={() => setHidden(false)}
      animate={{
        y: hidden ? -140 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`fixed inset-x-0 top-0 z-20 grid h-17 grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-center
    border-b border-[#26262e] bg-white dark:bg-[#0b0b0f]/70 px-10 backdrop-blur-[14px]
    transition-colors duration-300 ${isDark ? "dark" : ""} `}
    >
      <a
        href="#hero"
        className={`${barlow.className} justify-self-start text-2xl tracking-wide text-black dark:text-zinc-100`}
      >
        CA
        <span className="ml-0.5 inline-block size-[0.2em] bg-purple-700" />
      </a>
      <div className="hidden lg:contents">
        <nav className="">
          <ul className="flex gap-10 justify-self-center ">
            {headerNavigationLinks.map((link) => (
              <HeaderLink
                key={link.href}
                href={link.href}
                name={t(link.labelKey)}
              />
            ))}
          </ul>
        </nav>
        <div className="flex justify-self-end gap-3">
          <LanguageSwitcher />

          <a
            href="#contact"
            className={`${poppins500.className} group flex items-center gap-2 rounded-full bg-[#0F0F13] border-2 dark:border-zinc-500 dark:text-zinc-300 dark:hover:opacity-100 dark:hover:border-purple-700 dark:hover:text-white px-6 py-3 text-sm text-[#F7F7F7] shadow-[0_8px_20px_rgba(15,15,19,0.18)] transition-all hover:opacity-80 active:opacity-70 active:scale-95 duration-150`}
          >
            {t("contact")}
            <ArrowUpRight
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150"
              size={14}
              strokeWidth={2.5}
            />
          </a>
        </div>
      </div>
      <div className="justify-self-end lg:hidden flex items-center gap-4">
        <LanguageSwitcher />
        <HamburguerMenu />
      </div>
    </motion.header>
  );
}
