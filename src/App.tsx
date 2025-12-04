import { Hero } from "./components/Hero";
import { ResortCard } from "./components/ResortCard";
import { SocialSection } from "./components/SocialSection";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { resorts } from "./data/resorts";

function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900">
      <Navbar />
      <Hero />

      <main>
        <section id="resorts" className="py-24 px-4 container mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-semibold tracking-widest uppercase text-stone-500 mb-2 block">
              Experience the Hills
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900">
              Retreats in the Clouds
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {resorts.map((resort, index) => (
              <ResortCard key={resort.id} resort={resort} index={index} />
            ))}
          </div>
        </section>

        <div id="social">
          <SocialSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
