import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Script from "next/script";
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
          <footer className="grid grid-cols-[minmax(220px,.8fr)_1.3fr] items-start gap-x-12 gap-y-6 border-t border-line px-[clamp(24px,7.15vw,112px)] pt-[35px] pb-[25px] max-[820px]:grid-cols-1 max-[820px]:gap-[18px] max-[820px]:px-[5vw] max-[600px]:px-[23px] max-[600px]:pt-[27px] max-[600px]:pb-[22px]" id="about">
            <div>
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
            <nav aria-label="Footer navigation" className="flex flex-wrap justify-end gap-x-[22px] gap-y-3 max-[820px]:justify-start">
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/#Discover">Discover</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/gotras">Gotras</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/choultries">Choultries</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/sabhas">Sabhas</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/vocabulary">Sourashtra vocabulary</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/#principles">Our Principles</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/#contribute">Contribute</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/non-technical-contributing">Share knowledge</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/technical-contributing">Technical guide</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/#registration-overview">Join us</Link>
              <Link className="text-[13px] text-moss hover:underline hover:underline-offset-4" href="/#community-feedback">Contact</Link>
            </nav>
            <p className="col-span-full m-0 border-t border-line pt-[14px] text-[11px] leading-[1.7] text-[#77736b]">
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
            <span className="col-span-full text-[11px] tracking-[.12em] text-muted">
              MADE FOR THE COMMUNITY, WITH CARE.
            </span>
          </footer>
        </div>
      </body>
    </html>
  );
}
