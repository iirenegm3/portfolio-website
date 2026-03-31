export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[#c58aa5] md:flex-row">
        <p className="text-[#c58aa5]">
          © {new Date().getFullYear()} Irene Gil Martin
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="mailto:irene.gil.engineer@gmail.com"
            aria-label="Email"
            className="flex items-center gap-2 transition hover:text-[#e6c26a]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M4 6h16v12H4z" />
              <path d="M4 7l8 6 8-6" />
            </svg>
            <span>irene.gil.engineer@gmail.com</span>
          </a>

          <a
            href="https://www.linkedin.com/in/iirenegm/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex items-center gap-2 transition hover:text-[#e6c26a]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.96 1.96 0 1 0 5.3 6.92 1.96 1.96 0 0 0 5.25 3ZM20.44 12.54c0-2.95-1.57-4.32-3.67-4.32a3.18 3.18 0 0 0-2.87 1.58h-.05V8.5h-3.24c.04.85 0 11.5 0 11.5h3.24v-6.42c0-.34.02-.68.12-.92.27-.68.88-1.38 1.9-1.38 1.34 0 1.88 1.03 1.88 2.54V20H21s.04-6.9.04-7.46Z" />
            </svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}