import useFinderStore from "../../store/finder";
import { captialize } from "../../utils/functions";
const MainWindow = () => {
  const { selected } = useFinderStore();
  return (
    <div className="bg-gray-950 w-full h-full flex flex-col">
      {/* Heading Window */}
      {/* Dont render if  Projects Are clicked */}
      {(selected === "work" ||
        selected === "about" ||
        selected === "resume") && (
        <div className="border-b-2 border-gray-500 flex w-full h-[10%] justify-between items-center px-3">
          <div className="flex gap-4">
            <span className="text-gray-300">{"<"}</span>
            <span className="text-gray-300">{">"}</span>
            <p className="text-gray-300">{captialize(selected)}</p>
          </div>

          <img src="icons/search.svg" alt="Search" className="invert" />
        </div>
        // component
      )}
    </div>
  );
};

export default MainWindow;
