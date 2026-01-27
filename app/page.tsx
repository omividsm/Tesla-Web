import Navbar from "./components/navbar";
import HeroSection from "./components/heroSection";
import Products from "./components/products";
import Signup from "./auth/signup/page";
import Login from "./auth/login/page";
import Admin from "./admin/page";
import Page from "./cart/page";

export default function page() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Products />
      {/* <Page /> */}
     {/* <Admin />  */}
      {/* <Login /> */}
      {/* <Signup /> */}
    </>
  );
}
