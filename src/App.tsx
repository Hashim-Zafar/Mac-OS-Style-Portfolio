import { useEffect } from "react";
import Hero from "./pages/Hero";
import Navbar from "./pages/Navbar";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import TerminalWindow from "./components/Terminal";
import FinderWindow from "./components/Finder";
gsap.registerPlugin(Draggable);
function App() {
  return (
    <>
      {/* Desktop and larger screens: render the portfolio */}
      <section className="hidden lg:block lg:relative lg:h-screen lg:w-screen overflow-hidden">
        <Navbar />
        <Hero />
        <TerminalWindow />
        <FinderWindow />
      </section>

      {/* Small screens: show a dark fullscreen message */}
      <div className="lg:hidden flex min-h-screen w-full items-center justify-center bg-black/90 text-white p-4">
        <div className="max-w-md text-center">
          <h2 className="text-2xl font-semibold mb-4">Desktop Recommended</h2>
          <p className="text-lg">
            This portfolio is designed for desktop devices. Please view it on a
            larger screen for the best experience.
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
