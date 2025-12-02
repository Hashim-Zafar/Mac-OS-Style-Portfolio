import { sidebarItems } from "../utils";
import { projects } from "../utils";
import WindowWrapper from "../hoc/WindowWrapper";
import useFinderStore from "../store/finder";
import MainWindow from "./FinderComponents/MainWIndow";

const Finder = () => {
  const { selected, setSelected } = useFinderStore();
  return (
    <>
      <div className="w-full h-full flex ">
        {/* SideBar */}
        <div className="bg-gray-700 text-gray-300 w-[30%] flex flex-col px-4 h-full">
          <img
            src="icons/Window Controls.svg"
            alt="Terminal"
            width={46}
            height={10}
            className="mt-4 mb-4"
          />
          {/* Favourites div */}
          <div className="flex flex-col gap-3">
            <span className="text-gray-500 ">Favourites</span>
            {sidebarItems.map((item, index) => (
              <a
                onClick={() => setSelected(item.id)}
                className="flex gap-2"
                key={item.id}
                href="#"
              >
                <img src={item.img} alt={item.name} />
                <span>{item.name}</span>
              </a>
            ))}
          </div>
          {/* Projects Div */}
          <div className="flex flex-col gap-3 mt-4">
            <span className="text-gray-500 ">Projects</span>
            {projects.map((item, index) => (
              <a
                onClick={() => setSelected(item.id)}
                className="flex gap-2"
                key={item.name}
                href="#"
              >
                <img src="icons/file.svg" alt={item.name} />
                <span>{item.name}</span>
              </a>
            ))}
          </div>
        </div>
        {/* Main Window */}
        <MainWindow />
      </div>
    </>
  );
};

const FinderWindow = WindowWrapper({ Component: Finder, windowKey: "finder" });

export default FinderWindow;
