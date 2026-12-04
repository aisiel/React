import { useContext } from "react";
import { ThemeContext} from "../App";
import { UserContext } from "../contexts/UserContext";

const ComponentC = () => {
  const { value, update } = useContext(UserContext);
  const theme = useContext(ThemeContext)
  const handleIncrementCount = () => {
    update({ ...value, count: value.count + 1 });
  };

  return (
    <div>
      <p>Email : {value.email}</p>
      <p>Count : {value.count}</p>
      <p>Theme: {theme}</p>
      <button onClick={handleIncrementCount}>Increment</button>
    </div>
  );
};
export default ComponentC;
