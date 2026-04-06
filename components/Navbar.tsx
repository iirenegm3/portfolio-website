import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/55 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Image
          src="/logo.png"
          alt="IGM logo"
          width={35}
          height={35}
        />
        <Link
          href="/"
          className="text-sm font-semibold tracking-[0.12em] text-white"
        >
          Irene GM
        </Link>

        <nav className="flex items-center gap-6 text-sm text-neutral-300">
          <a href="#projects" className="transition hover:text-[#e6c26a]">
            Projects
          </a>
          <a href="#background" className="transition hover:text-[#e6c26a]">
            Background
          </a>
          <a
            href="https://www.linkedin.com/in/iirenegm/"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#e6c26a]"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </header>
  );
}