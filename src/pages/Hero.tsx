import { useEffect, useRef } from "react";
import Dock from "../components/Dock";

const Hero = () => {
  const mainRef = useRef<HTMLParagraphElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    new Promise<String>((resolve, reject) => {
      resolve("Promise");
    });
  }, []);
  return (
    <section className="w-full h-full flex items-center justify-center relative">
      <div className="flex flex-col items-center text-center">
        <p ref={mainRef} className="text-3xl font-georama text-gray-400">
          Hey, I'm Hashim! welcome to my
        </p>
        <p
          ref={subRef}
          className="text-9xl italic text-white font-georama mt-7"
        >
          Portfolio
        </p>
      </div>

      <Dock />
    </section>
  );
};

export default Hero;
