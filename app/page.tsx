import Navbar from "./components/navbar";
import HeroSection from './components/heroSection';
import Products from "./components/products";
import Signup from './auth/signup';
import Login from "./auth/login";
import Admin from './pages/adminPanel';
import Page from './cart/carts'


export default function page(){
  return(
    <>
    {/* <Navbar />
    <HeroSection />
    <Products />   */}
    {/* <Login /> */}
    {/* <Signup /> */}
    {/* <Admin /> */}
    <Page />
    </>
  );
}