import { poppins400 } from "../../fonts";

export default function Footer() {
  return (
    <footer
      id="footer"
      className={`scroll-mt-17 bg-[#0F0F13] p-10 text-zinc-400 text-center ${poppins400.className} text-sm`}
    >
      &copy; 2026 · Caio Lucas
    </footer>
  );
}
