import { FiArrowUp } from "react-icons/fi";
import { profile } from "../data";
import { wrap } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} flex flex-col gap-4 py-8 text-sm text-faint sm:flex-row sm:items-center sm:justify-between`}>
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.
        </p>
        <a href="#top" className="inline-flex w-fit items-center gap-1.5 font-semibold text-muted transition-colors hover:text-accent">
          Back to top <FiArrowUp />
        </a>
      </div>
    </footer>
  );
}
