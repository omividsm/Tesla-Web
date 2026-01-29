import Pages_navbar from "./components/page_Navbar";
import HeroSection from "./components/heroSection";
import Products from "./products/products";
import Footer from "./components/footer";
export default function page() {
  return (
    <>
      <Pages_navbar />
      <HeroSection />
      <Products />
      <Footer />
    </>
  );
}
