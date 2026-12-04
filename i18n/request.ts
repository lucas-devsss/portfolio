import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

import en from "@/messages/en.json";
import ptBR from "@/messages/pt-BR.json";

const messages = {
  en,
  "pt-BR": ptBR,
};

export default getRequestConfig(async () => {
  const cookieStore = await cookies();

  const requestedLocale = cookieStore.get("locale")?.value;

  const locale = requestedLocale === "en" ? "en" : "pt-BR";

  return {
    locale,
    messages: messages[locale],
  };
});
