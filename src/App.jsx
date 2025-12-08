import Hero from "./components/Hero";
import Product from "./components/Product";
import AboutUs from "./components/AboutUs";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhyPartner from "./components/Partner";
import GallerySection from "./components/Gallary";

export default function App() {
  return (
    <div className="bg-white text-gray-900 font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section id="hero">
        <Hero />
      </section>

      {/* Why Us */}
      <section id="why-us">
        <AboutUs />
      </section>

      {/* Products */}
      <section id="product">
        <Product />
      </section>

      <section>
        <WhyPartner />
      </section>

      <section id="gallary">
        <GallerySection />
      </section>

      {/* Call To Action */}
      <section id="cta">
        <CTA />
      </section>

      {/* Footer */}
      <section id="contact">
        <Footer />
      </section>
    </div>
  );
}
