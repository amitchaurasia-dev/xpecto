import "./App.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import About from "./components/sections/About";
import Portfolio from "./components/sections/Portfolio";
import ContactSection from "./components/sections/ContactSection";
import {
  navLinks,
  heroContent,
  servicesList,
  aboutContent,
  portfolioList,
} from "./data/landingData";

function App() {
  return (
    <>
      <Navbar brand="Dev" highlight="Craft" links={navLinks} />
      <main>
        <Hero data={heroContent} />
        <Services services={servicesList} />
        <About data={aboutContent} />
        <Portfolio projects={portfolioList} />
        <ContactSection />
      </main>
      <Footer brandName="DevCraft Studio" />
    </>
  );
}

export default App;
