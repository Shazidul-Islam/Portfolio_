import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-line border-t">
      <div className="text-muted mx-auto flex max-w-[1760px] flex-col items-start justify-between gap-4 px-5 py-8 text-sm sm:flex-row sm:items-center sm:px-8 lg:px-14 2xl:px-20">
        <p>
          © {new Date().getFullYear()} {site.name}. Set in Instrument Serif &amp; Geist.
          Built with Next.js.
        </p>
        <Link href="/#top" className="hover:text-fg inline-flex items-center gap-1.5">
          Back to top <ArrowUp size={14} aria-hidden />
        </Link>
      </div>
    </footer>
  );
}
