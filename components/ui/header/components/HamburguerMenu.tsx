import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { barlow, poppins500 } from "../../fonts";
import MenuLink from "./MenuLink";
import { headerNavigationLinks } from "../navigation";
import { ArrowUpRight } from "lucide-react";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

export default function HamburguerMenu() {
  const t = useTranslations("Header");

  return (
    <Sheet>
      <SheetTrigger
        aria-label="Abrir menu de navegação"
        render={
          <Button
            variant="ghost"
            size="icon"
            className=" dark:text-zinc-100 dark:shadow-none cursor-pointer"
          >
            <IconMenu2 strokeWidth={2.5} size={28} />
          </Button>
        }
      />
      <SheetContent
        className={"min-h-dvh bg-[#0F0F13] text-zinc-100"}
        side={"top"}
        showCloseButton={false}
      >
        <SheetHeader className="flex flex-row justify-between h-17 border-b border-zinc-800 px-10 ">
          <SheetClose
            render={
              <SheetTitle
                className={`${barlow.className} text-2xl tracking-wide text-zinc-100`}
              >
                <a
                  href="#hero"
                  className={`${barlow.className} justify-self-start text-2xl tracking-wide text-zinc-100`}
                >
                  CA
                  <span className="ml-0.5 inline-block size-[0.2em] bg-purple-700" />
                </a>
              </SheetTitle>
            }
          />

          <SheetClose
            aria-label="Fechar menu de navegação"
            className="flex items-center text-zinc-100 cursor-pointer"
          >
            <IconX strokeWidth={2.5} size={28} />
          </SheetClose>
        </SheetHeader>

        <nav>
          <ul className=" mt-10 flex flex-col gap-4 justify-center items-center">
            {headerNavigationLinks.map((link) => (
              <SheetClose
                key={link.href}
                render={
                  <MenuLink href={link.href} name={t(link.menuLabelKey)} />
                }
              />
            ))}
          </ul>
        </nav>
        <SheetClose
          render={
            <a
              href="#contact"
              className={`${poppins500.className} group mx-auto mt-12 flex items-center justify-center gap-2 rounded-full border-2 border-zinc-500 px-12 py-6 text-[20px] text-zinc-300 transition-all duration-150 hover:border-purple-700 hover:text-white active:scale-95`}
            >
              {t("contact")}
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150"
                size={28}
                strokeWidth={2.5}
              />
            </a>
          }
        />
      </SheetContent>
    </Sheet>
  );
}
