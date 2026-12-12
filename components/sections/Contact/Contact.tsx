import { Mail, MapPin } from "lucide-react";
import type { PortfolioConfig } from "@/config/types";
import { SocialIcon } from "@/components/SocialIcon";

interface ContactProps {
  config: PortfolioConfig;
}

export function Contact({ config }: ContactProps) {
  const { contact } = config;

  return (
    <section id="contact" className="scroll-mt-20 border-t border-border py-14">
      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          {contact.heading}
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
          {contact.subheading}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-medium text-white transition-opacity hover:opacity-90 dark:text-zinc-950"
          >
            <Mail className="h-4 w-4" />
            <span>{contact.email}</span>
          </a>

          {contact.location && (
            <span className="inline-flex items-center gap-1.5 text-muted">
              <MapPin className="h-4 w-4 text-accent" />
              <span>{contact.location}</span>
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-6">
          {contact.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.platform === "email" ? undefined : "_blank"}
              rel={
                social.platform === "email" ? undefined : "noopener noreferrer"
              }
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
              <span>{social.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
