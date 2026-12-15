import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { BackgroundLayer } from "./components/BackgroundLayer";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";

function App() {
  return (
    <>
      <style>{`
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
      `}</style>
      <BackgroundLayer />
      <div className="relative min-h-full">
        <main>
          <About />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
