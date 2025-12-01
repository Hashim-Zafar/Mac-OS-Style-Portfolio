import { dockApps, INITIAL_Z_INDEX, WINDOW_CONFIG } from "../utils";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import useWindowStore from "../store/window";

const Dock = () => {
  const dockRef = useRef<HTMLDivElement>(null);
  const { windows, openWindow, closeWindow, focusWindow } = useWindowStore();

  useEffect(() => {
    const dock = dockRef.current;

    if (!dock) return;
    const icons = dock.querySelectorAll<HTMLButtonElement>(".dock-icon");

    const animateIcons = (mouseX: number) => {
      //get the left distance of the dock
      const { left } = dock.getBoundingClientRect();
      icons.forEach((icon) => {
        //get the left distance of the icon
        const { left: iconLeft, width } = icon.getBoundingClientRect();
        const center = iconLeft - left + width / 2;
        const distance = Math.abs(mouseX - center);
        const intensity = Math.exp(-(distance ** 2) / 2000);

        gsap.to(icon, {
          scale: 1 + 0.25 * intensity,
          y: -15 * intensity,
          duration: 0.2,
          ease: "power1.out",
        });
      });
    };
    const handleMouseMove = (e: MouseEvent) => {
      const { left } = dock.getBoundingClientRect();
      animateIcons(e.clientX - left);
    };
    const resetIcons = () => {
      icons.forEach((icon) =>
        gsap.to(icon, {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "power1.out",
        })
      );
    };

    dock.addEventListener("mousemove", handleMouseMove);
    dock.addEventListener("mouseleave", resetIcons);

    return () => {
      dock.removeEventListener("mousemove", handleMouseMove);
      dock.removeEventListener("mouseleave", resetIcons);
    };
  }, []);
  type WindowKeys = keyof typeof WINDOW_CONFIG;

  const toggleApp = ({ id, canOpen }: { id: WindowKeys; canOpen: boolean }) => {
    if (!canOpen) return;

    const window = windows[id];
    if (!window) {
      console.error(`no App matching ${id}`);
    }
    if (window.isOpen) {
      closeWindow(id);
    } else {
      openWindow(id);
    }
    console.log(window);
  };

  return (
    <div className="absolute left-1/2 -translate-x-1/2 bottom-12 w-auto z-40">
      <div
        ref={dockRef}
        className="inline-flex items-end gap-1 px-8 py-2 rounded-[16px] bg-white/8 backdrop-blur-md border border-white/20 shadow-lg"
      >
        {dockApps.map((app) => (
          <button
            key={app.id}
            title={app.name}
            className={`dock-icon group relative flex flex-col items-center justify-end transition-transform duration-150 ${
              app.canOpen ? "cursor-pointer" : "opacity-50 cursor-not-allowed"
            }`}
            aria-label={app.name}
            onClick={() =>
              toggleApp({
                id: app.id as keyof typeof WINDOW_CONFIG,
                canOpen: app.canOpen,
              })
            }
          >
            <img
              src={`/${app.icon}`}
              alt={app.name}
              className="w-12 h-12 object-contain rounded-md "
            />

            {/* hover label */}
            <span className="pointer-events-none absolute bottom-full mb-2 left-1/2 -translate-x-1/2 rounded px-2 py-1 bg-white/80  text-xs whitespace-nowrap opacity-0 translate-y-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-y-0">
              {app.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Dock;
