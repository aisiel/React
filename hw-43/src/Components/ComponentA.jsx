import { useContext } from "react";
import ComponentB from "./ComponentB";
import { UserContext } from "../contexts/UserContext";

const ComponentA = () => {
  const { value } = useContext(UserContext);
  return (
    <div>
      <h1>{value.name}</h1>
      <ComponentB  />
    </div>
  );
};

export default ComponentA;
