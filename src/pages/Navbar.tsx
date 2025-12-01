import { useEffect, useState } from "react";
import { navLinks } from "../utils";
import { navIcons } from "../utils";

const formatDate = (date: Date) => {
  const weekday = date.toLocaleString("en-US", { weekday: "short" });
  const month = date.toLocaleString("en-US", { month: "short" });
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${weekday} ${month} ${day}  ${hour12}:${minutes}${ampm}`;
};

const Navbar = () => {
  const [now, setNow] = useState<Date>(new Date());

  // update every 30 seconds to keep the clock reasonably fresh
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white/50 backdrop-blur-sm ">
      <div className="flex items-center justify-between px-8 py-3 w-full">
        {/* Left group: logo, company name, nav links */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.svg"
              alt="logo"
              className="w-4 h-4 object-contain "
            />
            <span className=" text-sm font-semibold font-georama">
              Hashim's Portfolio
            </span>
          </div>

          <div className="flex items-center gap-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.type}`}
                className=" hover:text-white transition duration-300 text-[12px] font-georama"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right group: icons and date */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            {navIcons.map((iconPath, idx) => (
              <img
                key={idx}
                src={`/${iconPath}`}
                alt={`icon-${idx}`}
                className="w-4 h-4 object-contain opacity-90 hover:opacity-100 "
              />
            ))}
          </div>

          <div className="font-georama text-[12px]">{formatDate(now)}</div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
