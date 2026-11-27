import { barlow, poppins400 } from "../../fonts";
import SocialLinks from "./components/SocialLinks";

export default function Contact() {
  return (
    <section className="bg-[#0F0F13] px-[clamp(2.5rem,10vw,10rem)] py-30 flex justify-center flex-col items-center   ">
      <h2
        className={`uppercase ${barlow.className} text-center text-8xl uppercase text-white  md:text-9xl  flex gap-8 `}
      >
        vamos conversar
      </h2>
      <p className={`leading-[1.6] text-zinc-300 ${poppins400.className} mt-3`}>
        Fale comigo ou acompanhe minhas redes sociais
      </p>
      <SocialLinks />
    </section>
  );
}
