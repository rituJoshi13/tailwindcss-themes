import { Moon, Sun } from "lucide-react";
import "./App.css";
import { useMemo, useState } from "react";
import { type ThemeMode, themes } from "./theme";

const classNames = (...classes: Array<string | undefined | null | false>) =>
  classes.filter(Boolean).join(" ");

function App() {
  const [mode, setMode] = useState<ThemeMode>("dark");

  const currentTheme = useMemo(() => themes[mode], [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div
      className={classNames(
        "flex min-h-screen min-w-screen items-center justify-center transition-colors duration-500",
        currentTheme.root,
      )}
    >
      <div
        className={classNames(
          "card relative flex max-w-0 min-w-96 flex-col shadow-lg rounded-2xl transition-colors duration-500",
          currentTheme.card,
        )}
      >
        <button
          className={classNames(
            "absolute cursor-pointer top-4 right-4",
            currentTheme.text,
          )}
          onClick={toggleMode}
        >
          {mode === "dark" ? <Sun /> : <Moon />}
        </button>
        <div className="user-container flex flex-col items-center justify-center p-8">
          <div
            className={classNames(
              "user-image flex h-30 w-30 rounded-full shadow-lg overflow-auto",
              currentTheme.userImage,
            )}
          >
            <img src="https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=120" />
          </div>
          <h2
            className={classNames("mt-3 text-md font-bold", currentTheme.text)}
          >
            Ritu Joshi
          </h2>
          <span
            className={classNames(
              "text-sm font-extralight italic",
              currentTheme.text,
            )}
          >
            @ritu12443
          </span>
          <div
            className={classNames(
              "spacer m-4 h-0.5 w-full",
              currentTheme.spacer,
            )}
          ></div>
          <p
            className={classNames(
              "px-3 text-center font-normal",
              currentTheme.text,
            )}
          >
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Perferendis incidunt consectetur.
          </p>
          <button
            className={`m-8 mb-0 w-full p-2 font-semibold uppercase rounded-3xl shadow-lg ${currentTheme.button}`}
          >
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
