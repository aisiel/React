import ComponentA from "./Components/ComponentA";
import { createContext } from "react";

export const ThemeContext = createContext(null);

function App() {
  return (
    <div>
      <ThemeContext.Provider value={"dark"}>
        <ComponentA />{" "}
      </ThemeContext.Provider>
    </div>
  );
}

export default App;
