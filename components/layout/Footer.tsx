import { CONTACT_INFO } from "@/lib/constants";
import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black py-8 px-4 md:px-8 text-zinc-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold">
        <div>
          <p>© {currentYear}Todos los derechos reservados.</p>
        </div>

        <div className="flex items-center space-x-6">

          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
}
