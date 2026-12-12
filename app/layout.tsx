import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { getPortfolioConfig } from "@/lib/remote-config";
import { resolveAccentTokens } from "@/lib/theme";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const config = await getPortfolioConfig();
  return {
    title: {
      default: config.site.title,
      template: `%s | ${config.site.authorName}`,
    },
    description: config.site.description,
  };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const config = await getPortfolioConfig();
  const accent = resolveAccentTokens(
    config.theme.accent,
    config.theme.customAccent
  );

  const themeScript = `
    (function() {
      try {
        var stored = localStorage.getItem('nexops-theme');
        var def = '${config.theme.defaultMode}';
        var dark = stored ? stored === 'dark' : (def === 'dark' || (def === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches));
        if (dark) document.documentElement.classList.add('dark');
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={
        {
          "--accent-light": accent.light,
          "--accent-dark": accent.dark,
        } as CSSProperties
      }
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider defaultMode={config.theme.defaultMode}>
          <Navbar brandText={config.site.brandText} nav={config.nav} />
          <main className="flex-1">{children}</main>
          <Footer
            authorName={config.site.authorName}
            footerText={config.site.footerText}
            socials={config.contact.socials}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
