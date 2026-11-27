import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-line border-t">
      <div className="text-muted mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-3 px-5 py-8 font-mono text-[11px] sm:px-8">
        <p>
          © {year} {site.name}
        </p>
        <p>Built with Next.js &amp; Tailwind</p>
        <a href="#" className="hover:text-accent transition-colors">
          back to top ↑
        </a>
      </div>
    </footer>
  );
}
