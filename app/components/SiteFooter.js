import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-about">
          <Link className="brand footer-brand" href="/" aria-label="Andy Pharma home">
            <Image src="/images/logo.png" alt="Andy Pharma" width={684} height={189} />
          </Link>
          <p className="footer-description">
            Quality pharmaceutical formulations, rooted in trust and care.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <h2 className="footer-heading">Explore</h2>
          <Link href="/">Home</Link>
          <Link href="/about">About Us</Link>
          <Link href="/#products">Our Products</Link>
          <Link href="/contact">Contact Us</Link>
        </nav>

        <section className="footer-contact">
          <h2 className="footer-heading">Contact</h2>
          <address>
            <span>79/4, Sanvid Nagar, opposite Axis Bank, Kanadia Road, Indore 452018</span>
            <a href="tel:+919826081435">+91 98260 81435</a>
            <a href="mailto:sudipnegi27@gmail.com">sudipnegi27@gmail.com</a>
          </address>
        </section>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {new Date().getFullYear()} Andy Pharma. All rights reserved.</p>
          <Link className="footer-back-to-top" href="/#home">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
