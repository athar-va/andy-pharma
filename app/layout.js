import Image from "next/image";
import Link from "next/link";
import SiteNavigation from "./components/SiteNavigation";
import "./globals.css";

export const metadata = {
  title: "Andy Pharma",
  description: "Andy Pharma — pharmaceutical formulations company based in Indore, MP.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>

        <div className="brand-intro is-active" aria-hidden="true">
          <div className="brand-intro-content">
            <Image src="/images/logo.png" alt="" width={684} height={189} priority />
            <span className="brand-intro-rule" />
            <p>Quality you can trust</p>
          </div>
        </div>

        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/" aria-label="Andy Pharma home">
              <Image src="/images/logo.png" alt="Andy Pharma" width={684} height={189} priority />
            </Link>
            <SiteNavigation />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
