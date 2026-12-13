import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Service from "./components/Service.jsx";
import About from "./components/About.jsx";
import Specials from "./components/Specials.jsx";
import Menu from "./components/Menu.jsx";
import Events from "./components/Events.jsx";
import Testimonial from "./components/Testimonial.jsx";
import Chefs from "./components/Chefs.jsx";
import Gallery from "./components/Gallery.jsx";
import Reservation from "./components/Reservation.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <Service />
        <About />
        <Specials />
        <Menu />
        <Events />
        <Testimonial />
        <Chefs />
        <Gallery />
        <Reservation />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
