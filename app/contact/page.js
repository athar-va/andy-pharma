import Link from "next/link";
import ContactForm from "../components/ContactForm";
import SiteFooter from "../components/SiteFooter";
import ScrollReveal from "../components/ScrollReveal";

export const metadata = {
  title: "Contact Us | Andy Pharma",
  description:
    "Contact ND Pharmaceuticals in Indore for questions about our pharmaceutical formulations and services.",
};

export default function ContactPage() {
  return (
    <>
      <ScrollReveal />
      <main id="main" className="contact-page">
        <div className="contact-page-inner">
          <header className="contact-page-header" data-scroll-reveal>
            <p className="eyebrow"><span className="eyebrow-mark" /> Get in touch</p>
            <h1>Contact Us</h1>
            <p>
              Have a question about our formulations or working with us? We would
              be glad to hear from you.
            </p>
          </header>

          <div className="contact-page-grid">
            <section className="contact-detail-list" aria-label="Contact information">
              <article className="contact-detail-card" data-scroll-reveal>
                <h2>Visit Us</h2>
                <address>
                  79/4, Sanvid Nagar, opposite Axis Bank, Kanadia Road,
                  <br />
                  Indore 452018, Madhya Pradesh, India
                </address>
              </article>
              <article className="contact-detail-card" data-scroll-reveal>
                <h2>Call Us</h2>
                <a href="tel:+919826081435">+91 98260 81435</a>
              </article>
              <article className="contact-detail-card" data-scroll-reveal>
                <h2>Email Us</h2>
                <a href="mailto:sudipnegi27@gmail.com">sudipnegi27@gmail.com</a>
              </article>
            </section>

            <section className="contact-form-panel" data-scroll-reveal>
              <h2>Send us a message</h2>
              <p>Share a few details and we will be glad to connect.</p>
              <ContactForm />
            </section>
          </div>

          <Link className="contact-home-link" href="/">
            <span aria-hidden="true">←</span> Back to home
          </Link>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
