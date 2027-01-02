import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Script from "next/script";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SunMark from "@/components/sun-mark";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
  title: {
    default: "Sourashtra — A Community Archive",
    template: "%s — Sourashtra",
  },
  description:
    "A living archive for the histories, language, family traditions, and stories of the Sourashtra community.",
  openGraph: {
    title: "Sourashtra — A Community Archive",
    description:
      "A community archive for the histories, language, and stories of Sourashtra.",
    siteName: "Sourashtra",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sourashtra — A Community Archive",
    description:
      "A community archive for the histories, language, and stories of Sourashtra.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html className="scroll-smooth scroll-pt-[85px] max-[600px]:scroll-pt-[72px]" lang="en">
      <head>
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link
          crossOrigin="anonymous"
          href="https://fonts.gstatic.com"
          rel="preconnect"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {process.env.NODE_ENV === "production" && (
          <Script
            src="https://cloud.umami.is/script.js"
            data-website-id="9c912d95-df23-49bc-9b22-c33dff80d963"
            strategy="afterInteractive"
          />
        )}
      </head>
      <body className="bg-paper font-sans text-base text-ink antialiased">
        <div className="mx-auto w-full overflow-clip">
          <div className="flex h-[33px] items-center justify-center gap-[9px] bg-moss text-[12px] tracking-[.045em] text-[#e9eee9] max-[600px]:h-[30px] max-[600px]:text-[11px]">
            <span className="size-[5px] rounded-full bg-[#d3b684]" />
            A living archive for a story still being written
            <span className="ml-[5px] text-[9px] tracking-[.13em] text-[#cbd6cc] max-[600px]:hidden">EST. 2015</span>
          </div>
          <SiteHeader />
          <main>{children}</main>
          <footer className="border-t border-line px-[clamp(24px,7.15vw,112px)] pt-[38px] pb-[22px] max-[820px]:px-[5vw] max-[600px]:px-[23px] max-[600px]:pt-[30px]" id="about">
            <div className="grid grid-cols-[minmax(190px,1.25fr)_repeat(4,minmax(110px,.7fr))] items-start gap-x-8 gap-y-8 max-[1100px]:grid-cols-3 max-[820px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:gap-y-7">
            <div className="max-[1100px]:col-span-3 max-[820px]:col-span-2 max-[600px]:col-span-1">
              <Link
                aria-label="I am sourashtrian home"
                className="inline-flex items-center gap-[11px]"
                href="/"
              >
                <SunMark className="size-10 shrink-0 text-moss" />
                <span className="grid gap-[3px]">
                  <span className="font-heading text-[19px] font-semibold tracking-[-.035em]">I am sourashtrian</span>
                  <span className="text-[11px] leading-[1.4] tracking-[.07em] text-[#57544e]">
                    Protect, Develop, Strengthen
                  </span>
                </span>
              </Link>
              <p className="mt-3 max-w-[340px] text-[14px] leading-[1.7] text-[#77736b]">
                Stories, language, and living memory—kept together for
                generations to come.
              </p>
            </div>
            <nav aria-label="Explore" className="grid content-start gap-[9px]">
              <h2 className="mb-1 text-[11px] font-semibold tracking-[.13em] text-clay">EXPLORE</h2>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/discover">Stories &amp; principles</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/gotras">Gotras</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/choultries">Choultries</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/sabhas">Sabhas</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/vocabulary">Vocabulary</Link>
            </nav>
            <nav aria-label="Community" className="grid content-start gap-[9px]">
              <h2 className="mb-1 text-[11px] font-semibold tracking-[.13em] text-clay">COMMUNITY</h2>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/books">Book library</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/hall-of-fame">Hall of fame</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/member-achievements">Member achievements</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/non-technical-contributing">Share knowledge</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/technical-contributing">Technical guide</Link>
            </nav>
            <nav aria-label="Legal and contact" className="grid content-start gap-[9px]">
              <h2 className="mb-1 text-[11px] font-semibold tracking-[.13em] text-clay">LEGAL &amp; CONTACT</h2>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/privacy-policy">Privacy policy</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/terms-and-conditions">Terms &amp; conditions</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/acceptable-use-policy">Acceptable use</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/data-retention-policy">Data retention</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/#community-feedback">Contact us</Link>
            </nav>
            <nav aria-label="Social media" className="grid content-start gap-[9px]">
              <h2 className="mb-1 text-[11px] font-semibold tracking-[.13em] text-clay">SOCIAL</h2>
              <a className="inline-flex items-center gap-1 text-[13px] text-moss hover:underline hover:underline-offset-4" href="https://www.instagram.com/iamsourashtrian" rel="noopener noreferrer" target="_blank">
                Instagram <ArrowUpRight aria-hidden="true" size={13} />
              </a>
              <a className="inline-flex items-center gap-1 text-[13px] text-moss hover:underline hover:underline-offset-4" href="https://www.facebook.com/iamsourashtrian/" rel="noopener noreferrer" target="_blank">
                Facebook <ArrowUpRight aria-hidden="true" size={13} />
              </a>
              <a className="inline-flex items-center gap-1 text-[13px] text-moss hover:underline hover:underline-offset-4" href="https://whatsapp.com/channel/0029VaF0V1SJkK7JFjyHMZ1y" rel="noopener noreferrer" target="_blank">
                WhatsApp channel <ArrowUpRight aria-hidden="true" size={13} />
              </a>
              <a className="inline-flex items-center gap-1 text-[13px] text-moss hover:underline hover:underline-offset-4" href="https://www.linkedin.com/company/iamsourashtrian/" rel="noopener noreferrer" target="_blank">
                LinkedIn <ArrowUpRight aria-hidden="true" size={13} />
              </a>
            </nav>
            </div>
            <div className="mt-8 flex items-end justify-between gap-5 border-t border-line pt-4 max-[600px]:flex-col max-[600px]:items-start">
            <p className="m-0 max-w-[620px] text-[11px] leading-[1.7] text-[#77736b]">
              Somnath Temple photo by{" "}
              <a className="text-moss underline underline-offset-2" href="https://commons.wikimedia.org/wiki/File:Somanath_mandir_(cropped).jpg">
                B. SurajPatro1997
              </a>
              , shared under{" "}
              <a className="text-moss underline underline-offset-2" href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>
              .
            </p>
            <div className="shrink-0 text-right max-[600px]:text-left">
              <span className="block text-[11px] tracking-[.12em] text-muted">
                © 2026 I AM SOURASHTRIAN
              </span>
              <span className="mt-1 block text-[10px] tracking-[.1em] text-muted">
                MADE FOR THE COMMUNITY, WITH CARE.
              </span>
            </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
