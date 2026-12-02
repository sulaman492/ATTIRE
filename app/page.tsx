import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DailyCollections from "./components/DailyCollections";
import MoveDifferently from "./components/MoveDifferently";
import FeaturesBar from "./components/FeaturesBar";
import ProductSection from "./components/ProductSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <main id="top">
        <Navbar />
        <Hero />
        <DailyCollections />
        <MoveDifferently />
        <FeaturesBar />
        <ProductSection />
      </main>
      <Footer />
    </>
  );
}
