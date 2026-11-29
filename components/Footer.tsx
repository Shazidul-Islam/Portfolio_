import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}. Set in Instrument Serif &amp; Geist. Built with
          Next.js.
        </p>
        <Link href="/#top" className="inline-flex items-center gap-1.5 hover:text-fg">
          Back to top <ArrowUp size={14} aria-hidden />
        </Link>
      </div>
    </footer>
  );
}
