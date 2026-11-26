import { barlow, poppins300, poppins400 } from "../../fonts";
import vaultis from "/vaultis.png";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "../../badge";

export default function Projects() {
  return (
    <section className="min-h-dvh bg-[#0F0F13] py-30 border-y px-[clamp(2.5rem,10vw,10rem)] border-zinc-400">
      <h2
        className={`${barlow.className} text-7xl sm:text-8xl uppercase text-white  md:text-9xl lg:text-[156px] mb-10 `}
      >
        Projetos
      </h2>

      <div className="grid justify-center grid-cols-3">
        <Card className="relative mx-auto w-full border border-zinc-800 rounded-none bg-[#0f0f13] hover:bg-white/2 pt-9">
          <div className="absolute inset-0 z-30 aspect-video " />
          <CardHeader>
            <Image
              src={"/vaultis1.png"}
              className="mb-7 aspect-16/10 border-[#26262e] border-2 rounded-2xl object-top object-cover"
              width={1905}
              height={880}
              alt="ad"
            />
            <CardTitle
              className={`${barlow.className} leading-none text-4xl text-zinc-100 mb-2.5`}
            >
              Vaultis
            </CardTitle>
            <CardDescription
              className={`text-zinc-300 ${poppins300.className} leading-[1.6] text-base mb-5`}
            >
              Vaultis is a SPA that consumes the Akabab Superhero API to list
              731 characters. It features a click-paginated catalog, real-time
              search, character detail pages, and a team recruitment system.
            </CardDescription>

            <div className="flex gap-x-2 gap-y-3  flex-wrap">
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700 text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
            </div>
          </CardHeader>
          <CardFooter className="rounded-none bg-transparent border-t-zinc-800 pb-7 flex items-center gap-4">
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
          </CardFooter>
        </Card>
        <Card className="relative mx-auto w-full border border-zinc-800 rounded-none bg-[#0f0f13] hover:bg-white/2 pt-9">
          <div className="absolute inset-0 z-30 aspect-video " />
          <CardHeader>
            <Image
              src={"/vaultis1.png"}
              className="mb-7 aspect-16/10 border-[#26262e] border-2 rounded-2xl object-top object-cover"
              width={1905}
              height={880}
              alt="ad"
            />
            <CardTitle
              className={`${barlow.className} leading-none text-4xl text-zinc-100 mb-2.5`}
            >
              Vaultis
            </CardTitle>
            <CardDescription
              className={`text-zinc-300 ${poppins300.className} leading-[1.6] text-base mb-5`}
            >
              Vaultis is a SPA that consumes the Akabab Superhero API to list
              731 characters. It features a click-paginated catalog, real-time
              search, character detail pages, and a team recruitment system.
            </CardDescription>

            <div className="flex gap-x-2 gap-y-3  flex-wrap">
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700 text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
            </div>
          </CardHeader>
          <CardFooter className="rounded-none bg-transparent border-t-zinc-800 pb-7 flex items-center gap-4">
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
          </CardFooter>
        </Card>
        <Card className="relative mx-auto w-full border border-zinc-800 rounded-none bg-[#0f0f13] hover:bg-white/2 pt-9">
          <div className="absolute inset-0 z-30 aspect-video " />
          <CardHeader>
            <Image
              src={"/vaultis1.png"}
              className="mb-7 aspect-16/10 border-[#26262e] border-2 rounded-2xl object-top object-cover"
              width={1905}
              height={880}
              alt="ad"
            />
            <CardTitle
              className={`${barlow.className} leading-none text-4xl text-zinc-100 mb-2.5`}
            >
              Vaultis
            </CardTitle>
            <CardDescription
              className={`text-zinc-300 ${poppins300.className} leading-[1.6] text-base mb-5`}
            >
              Vaultis is a SPA that consumes the Akabab Superhero API to list
              731 characters. It features a click-paginated catalog, real-time
              search, character detail pages, and a team recruitment system.
            </CardDescription>

            <div className="flex gap-x-2 gap-y-3  flex-wrap">
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700 text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
            </div>
          </CardHeader>
          <CardFooter className="rounded-none bg-transparent border-t-zinc-800 pb-7 flex items-center gap-4">
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
          </CardFooter>
        </Card>
        <Card className="relative mx-auto w-full border border-zinc-800 rounded-none bg-[#0f0f13] hover:bg-white/2 pt-9">
          <div className="absolute inset-0 z-30 aspect-video " />
          <CardHeader>
            <Image
              src={"/vaultis1.png"}
              className="mb-7 aspect-16/10 border-[#26262e] border-2 rounded-2xl object-top object-cover"
              width={1905}
              height={880}
              alt="ad"
            />
            <CardTitle
              className={`${barlow.className} leading-none text-4xl text-zinc-100 mb-2.5`}
            >
              Vaultis
            </CardTitle>
            <CardDescription
              className={`text-zinc-300 ${poppins300.className} leading-[1.6] text-base mb-5`}
            >
              Vaultis is a SPA that consumes the Akabab Superhero API to list
              731 characters. It features a click-paginated catalog, real-time
              search, character detail pages, and a team recruitment system.
            </CardDescription>

            <div className="flex gap-x-2 gap-y-3  flex-wrap">
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700 text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
            </div>
          </CardHeader>
          <CardFooter className="rounded-none bg-transparent border-t-zinc-800 pb-7 flex items-center gap-4">
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
          </CardFooter>
        </Card>
        <Card className="relative mx-auto w-full border border-zinc-800 rounded-none bg-[#0f0f13] hover:bg-white/2 pt-9">
          <div className="absolute inset-0 z-30 aspect-video " />
          <CardHeader>
            <Image
              src={"/vaultis1.png"}
              className="mb-7 aspect-16/10 border-[#26262e] border-2 rounded-2xl object-top object-cover"
              width={1905}
              height={880}
              alt="ad"
            />
            <CardTitle
              className={`${barlow.className} leading-none text-4xl text-zinc-100 mb-2.5`}
            >
              Vaultis
            </CardTitle>
            <CardDescription
              className={`text-zinc-300 ${poppins300.className} leading-[1.6] text-base mb-5`}
            >
              Vaultis is a SPA that consumes the Akabab Superhero API to list
              731 characters. It features a click-paginated catalog, real-time
              search, character detail pages, and a team recruitment system.
            </CardDescription>

            <div className="flex gap-x-2 gap-y-3  flex-wrap">
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700 text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
              <Badge
                className={`${poppins300.className} border-zinc-700  text-sm px-3.5 py-4`}
              >
                React
              </Badge>
            </div>
          </CardHeader>
          <CardFooter className="rounded-none bg-transparent border-t-zinc-800 pb-7 flex items-center gap-4">
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
            <a
              href=""
              className={` ${poppins400.className} group flex  text-zinc-100 items-center gap-1  text-sm  transition-all border-b border-transparent hover:border-b-zinc-100`}
            >
              Site ao vivo
              <ArrowUpRight
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-150 text-violet-600"
                size={12}
                strokeWidth={2.5}
              />
            </a>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}
