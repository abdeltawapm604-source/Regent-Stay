import Hero from "../components/Hero";
import FeaturedDestinations from "../components/FeaturedDestinations";
import Experience from "../components/Experience";
import ExclusiveSuites from "../components/ExclusiveSuites";
import FeaturedHotels from "../components/FeaturedHotels";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedDestinations />
      <Experience />
      <ExclusiveSuites />
      <FeaturedHotels />
      <Footer />
    </main>
  );
}