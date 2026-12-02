"use client";

import { changeLocale } from "@/services/locale";
import { useLocale } from "next-intl";

export function LanguageSwitcher() {
  const locale = useLocale();

  async function handleChange() {
    await changeLocale(locale === "en" ? "pt-BR" : "en");
  }

  return (
    <button onClick={handleChange}>{locale === "en" ? "EN" : "PT-BR"}</button>
  );
}
