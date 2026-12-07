import Image from "next/image";
import Link from "next/link";
import SiteFooter from "./components/SiteFooter";
import ScrollReveal from "./components/ScrollReveal";

const products = [
  { image: "project-1.jpg", name: "ANDYCURE-HP", alt: "ANDYCURE-HP tablets" },
  { image: "project-2.jpg", name: "NDBONE-D3", alt: "NDBONE-D3 cholecalciferol capsules" },
  { image: "project-3.jpg", name: "Ultra-P", alt: "Ultra-P tablets" },
  { image: "project-4.jpg", name: "DICLO FIN Gel", alt: "DICLO FIN gel" },
  { image: "project-5.jpg", name: "DYCOLLAGE-C", alt: "DYCOLLAGE-C tablets" },
  { image: "project-6.jpg", name: "DICLO FIN-S Gel", alt: "DICLO FIN-S gel" },
  { image: "project-7.jpg", name: "Prega-M 75", alt: "Prega-M 75 capsules" },
  { image: "project-8.jpg", name: "MY VIT", alt: "MY VIT syrup" },
  { image: "project-9.jpg", name: "NDBONE-D3", alt: "NDBONE-D3 Vitamin D3 60000 I.U." },
];

export default function HomePage() {
  return (
    <>
      <ScrollReveal />
      <main id="main">
        <section className="hero" id="home" aria-label="Andy Pharma">
          <div className="hero-background">
            <Image
              src="/images/hero-pharma.jpg"
              alt=""
              fill
              sizes="100vw"
              preload
              fetchPriority="high"
            />
          </div>
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 className="hero-title">Andy Pharma</h1>
              <p className="hero-tagline">Quality you can trust</p>
            </div>
          </div>
        </section>

        <section className="about-section section-wrap" id="about" data-scroll-reveal>
          <div className="about-copy">
            <h2>Who We Are</h2>
            <p>
              Established in 2004, <strong>ND Pharmaceuticals</strong> is an Indore-based pharmaceutical formulations company driven by a commitment to quality, innovation, and accessible healthcare.
            </p>
            <p>
              Founded by Mr. Sudeep Negi, a registered pharmacist with over 20 years of industry experience, the company combines deep pharmaceutical expertise with a forward-looking approach to deliver reliable, high-quality formulations at competitive prices.
            </p>
            <p>
              With a strong focus on customer relationships and continuous growth, we strive to make a meaningful contribution to better healthcare.
            </p>
            <p className="about-promise">
              <strong>Quality in every formulation. Trust in every relationship.</strong>
            </p>
            <Link className="about-page-link" href="/about">
              Discover our story <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="section-wrap">
            <div className="section-heading" data-scroll-reveal>
              <div>
                <h2>Our Products</h2>
              </div>
            </div>
            <div className="product-grid" data-scroll-reveal>
              {products.map((product) => (
                <article className="product-card" key={product.image}>
                  <Image
                    src={`/images/${product.image}`}
                    alt={product.alt}
                    width={550}
                    height={450}
                    sizes="(max-width: 620px) 50vw, (max-width: 900px) 50vw, 33vw"
                  />
                  <div className="product-caption">
                    <span>{product.name}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-band" id="contact" data-scroll-reveal>
          <div className="section-wrap contact-inner">
            <div>
              <h2>Quality you can trust</h2>
            </div>
            <Link className="button button-light" href="/contact">
              Contact Us <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
