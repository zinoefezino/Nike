import Hero from "./assets/sections/Hero.jsx";
import PopularProducts from "./assets/sections/PopularProducts.jsx";
import SuperQuality from "./assets/sections/SuperQuality.jsx";
import Services from "./assets/sections/Services.jsx";
import SpecialOffer from "./assets/sections/SpecialOffer.jsx";
import CustomerReviews from "./assets/sections/CustomerReview.jsx";
import Subscribe from "./assets/sections/Subscribe.jsx";
import Footer from "./assets/sections/Footer.jsx";
import Nav from "./components/Nav.jsx";

const App = () => {
  return (
    <>
      <Nav />
      <Hero />
      <PopularProducts />
      <SuperQuality />
      <Services />
      <SpecialOffer />
      <CustomerReviews />
      <Subscribe />
      <Footer />
    </>
  );
};

export default App;
