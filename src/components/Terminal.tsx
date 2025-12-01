import WindowWrapper from "../hoc/WindowWrapper";
import { techStack } from "../utils";

const Terminal = () => {
  return (
    <>
      <div id="window-header">
        <img src="icons/Window Controls.svg" alt="Terminal" />
        <h2 className="">Tech stack</h2>
      </div>

      <div className="techstack">
        <p>
          <span>@Hashim %</span>
          show tech stack
        </p>

        <div className="lable">
          <p className="w-32">Category</p>
          <p>Technologies</p>
        </div>

        <ul className="content">
          {techStack.map((item) => (
            <li key={item.id}>
              <p className="w-32 text-green-500 inline-flex gap-4">
                <span>✓</span>
                {item.name}
              </p>
              <p>{item.stack}</p>
            </li>
          ))}
        </ul>

        <div className="end">
          <p className="text-green-500 inline-flex gap-4">
            <span>✓</span>
            <span>
              {techStack.length} of {techStack.length} stacks loaded
              successfully (100%)
            </span>
          </p>
          <p className="inline-flex gap-4 mt-2">
            <span>⚑</span>
            Render time: 6ms
          </p>
        </div>
        <p className="mt-8">
          <span>@Hashim %</span>
          github stats
        </p>
      </div>
    </>
  );
};

const TerminalWindow = WindowWrapper({
  Component: Terminal,
  windowKey: "terminal",
});

export default TerminalWindow;
