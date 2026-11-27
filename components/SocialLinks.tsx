import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { BrandIcon } from "./Icons";

/** Icon-only social links. Each one has an accessible label. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {site.socials.map((social) => (
        <li key={social.id}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.name} on ${social.label}`}
            title={social.label}
            className="border-line text-muted hover:border-accent/50 hover:text-accent grid h-9 w-9 place-items-center rounded-lg border transition-colors"
          >
            <BrandIcon name={social.id} />
          </a>
        </li>
      ))}
      <li>
        <a
          href={`mailto:${site.email}`}
          aria-label={`Email ${site.name}`}
          title="Email"
          className="border-line text-muted hover:border-accent/50 hover:text-accent grid h-9 w-9 place-items-center rounded-lg border transition-colors"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}
