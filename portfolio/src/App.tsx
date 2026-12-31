import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { BackgroundLayer } from "./components/BackgroundLayer";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Hero } from "./components/Hero";

function App() {
  return (
    <>
      <style>{`
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
      `}</style>

      <div className="relative min-h-full">
        <BackgroundLayer />
        <main>
          <Hero />
          <About />
          <Experience />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
