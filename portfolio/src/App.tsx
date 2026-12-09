import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { BackgroundLayer } from "./components/BackgroundLayer";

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
      <div className="min-h-full">
        <main>
          <About />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
