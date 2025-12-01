import useWindowStore from "../store/window";
import { WINDOW_CONFIG } from "../utils";
import { useRef, useEffect } from "react";
import { useLayoutEffect } from "react";
import gsap from "gsap";

interface propType {
  Component: React.ComponentType;
  windowKey: keyof typeof WINDOW_CONFIG;
}

const WindowWrapper = ({ Component, windowKey }: propType) => {
  const Wrapped = (props: any) => {
    const { windows } = useWindowStore();
    const { isOpen, zIndex } = windows[windowKey];
    const sectionref = useRef<HTMLElement>(null);
    // useEffect(() => {
    //   const el = sectionref.current;
    //   if (!el || !isOpen) return;

    //   el.style.display = "block";
    // }, [isOpen]);

    useLayoutEffect(() => {
      const el = sectionref.current;
      if (!el) return;
      el.style.display = isOpen ? "block" : "none";
    }, [isOpen]);

    return (
      <section
        ref={sectionref}
        id={windowKey}
        className="absolute"
        style={{ zIndex }}
      >
        <Component {...props} />
      </section>
    );
  };

  Wrapped.displayName = `WindowWrapper(${
    Component.displayName || Component.name || "Component"
  })`;

  return Wrapped;
};

export default WindowWrapper;
