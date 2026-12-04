"use client";

import { changeLocale } from "@/services/locale";
import { useLocale } from "next-intl";
import { IconLanguageHiragana } from "@tabler/icons-react";
import { poppins400 } from "../../fonts";
export function LanguageSwitcher() {
  const locale = useLocale();

  async function handleChange() {
    await changeLocale(locale === "en" ? "pt-BR" : "en");
  }

  return (
    <button
      className={`flex items-center ${poppins400.className} text-sm border-2 px-3 min-h-2.5 rounded-2xl hover:border-zinc-600 duration-300 cursor-pointer gap-2 border-zinc-300 hover:bg-zinc-100 dark:bg-[#0F0F13] dark:border-zinc-500 dark:text-zinc-300 dark:hover:bg-[#0F0F13] dark:hover:border-purple-700 dark:hover:text-white`}
      onClick={handleChange}
    >
      <IconLanguageHiragana className="text-[18px]" stroke={1} />
      {locale === "en" ? "EN" : "PT-BR"}
    </button>
  );
}
