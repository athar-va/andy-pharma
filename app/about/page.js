import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import ScrollReveal from "../components/ScrollReveal";

export const metadata = {
  title: "About Us | Andy Pharma",
  description:
    "Learn about ND Pharmaceuticals, its leadership, expertise, people, and commitment to quality healthcare solutions.",
};

export default function AboutPage() {
  return (
    <>
      <ScrollReveal />
      <main id="main" className="about-page">
        <article className="about-page-inner">
          <header className="about-page-header" data-scroll-reveal>
            <h1>About Us</h1>
          </header>

          <div className="about-page-content">
            <p className="about-page-lead" data-scroll-reveal>
              Established in 2004 by{" "}
              <strong>
                Mr. Sudeep Negi, a registered pharmacist with over two decades of
                professional experience
              </strong>
              , ND Pharmaceuticals is an Indore-based pharmaceutical formulations
              company committed to advancing healthcare through quality-driven,
              effective, and accessible pharmaceutical solutions.
            </p>

            <p data-scroll-reveal>
              At ND Pharmaceuticals, we believe that better healthcare begins with
              better formulations. Guided by a strong foundation in pharmaceutical
              expertise and a commitment to continuous innovation, we strive to
              develop and deliver formulations that meet high standards of quality,
              efficacy, and reliability.
            </p>

            <section data-scroll-reveal>
              <h2>Leadership &amp; Expertise</h2>
              <p>
                At the heart of ND Pharmaceuticals is its founder, Mr. Sudeep Negi,
                whose extensive experience and deep understanding of pharmaceutical
                formulations drive the company&apos;s vision and growth. Passionate
                about innovation and evolving industry practices, he brings together
                technical expertise, strategic foresight, and a quality-first
                approach to the organisation.
              </p>
              <p>
                Under his leadership, the company continues to strengthen its
                capabilities, explore new opportunities in pharmaceutical
                development, and deliver dependable solutions across its product
                portfolio.
              </p>
            </section>

            <section data-scroll-reveal>
              <h2>Our Commitment</h2>
              <p>
                We are committed to making quality healthcare solutions accessible
                through high-quality pharmaceutical formulations at competitive and
                affordable prices. Our focus extends beyond products to building
                lasting relationships with customers, healthcare professionals, and
                business partners through trust, consistency, and service excellence.
              </p>
            </section>

            <section data-scroll-reveal>
              <h2>Our People &amp; Progress</h2>
              <p>
                Our dedicated team of sales professionals plays a vital role in
                expanding our market presence and ensuring our formulations reach
                the customers and markets they serve. Backed by focused leadership,
                strategic business planning, and effective resource management, ND
                Pharmaceuticals continues to move forward with a clear vision for
                sustainable growth.
              </p>
            </section>

            <p className="about-page-conclusion" data-scroll-reveal>
              Since our inception, our journey has been driven by one enduring
              commitment:{" "}
              <strong>
                to contribute to better health through quality, innovation, and
                trust.
              </strong>
            </p>
          </div>

          <Link className="about-page-home-link" href="/" data-scroll-reveal>
            <span aria-hidden="true">←</span> Back to home
          </Link>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
