import Hero from "./components/Hero";
import Product from "./components/Product";
import WhyUs from "./components/WhyUs";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhyPartner from "./components/Partner";
import GallerySection from "./components/Gallary";

export default function App() {
  return (
    <div className="bg-white text-gray-900 font-sans overflow-x-hidden">

      {/* Navigation */}
      {/* <Navbar /> */}

      {/* Hero Section */}
      <section id="hero">
        <Hero />
      </section>

      {/* Why Us */}
      <section id="why-us">
        <WhyUs />
      </section>

      {/* Products */}
      <section id="product">
        <Product />
      </section>

      <section>
        <WhyPartner />
      </section>

      <section>
        <GallerySection />
      </section>

      

      {/* Call To Action */}
      <section id="contact">
        <CTA />
      </section>

      {/* Footer */}
      <section>
        <Footer />
      </section>
    </div>
  );
}
