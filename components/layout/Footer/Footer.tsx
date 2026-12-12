import type { SocialLink } from "@/config/types";
import { SocialIcon } from "@/components/SocialIcon";

interface FooterProps {
  authorName: string;
  footerText: string;
  socials: SocialLink[];
}

export function Footer({ authorName, footerText, socials }: FooterProps) {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="font-medium text-foreground">{authorName}</p>
          <p className="text-xs text-muted">{footerText}</p>
        </div>

        <div className="flex items-center gap-4">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.platform === "email" ? undefined : "_blank"}
              rel={
                social.platform === "email" ? undefined : "noopener noreferrer"
              }
              aria-label={social.label}
              className="text-muted transition-colors hover:text-accent"
            >
              <SocialIcon platform={social.platform} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
