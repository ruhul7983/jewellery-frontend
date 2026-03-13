import Navbar from "@/components/Navbar/Navbar";
import AboutSection from "./_sections/AboutSection";
import CategorySection from "./_sections/CategorySection";
import ContactSection from "./_sections/ContactSection";
import Hero from "./_sections/Hero";
import ProductSection from "./_sections/ProductSection";
import ReviewSection from "./_sections/ReviewSection";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <CategorySection />
      <ProductSection />
      <AboutSection />
      <ReviewSection />
      <ContactSection />
      <Footer/>
    </div>
  );
}
