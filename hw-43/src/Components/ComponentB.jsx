import { Button } from "./Button";
import ComponentC from "./ComponentC";
const ComponentB = () => {
  return (
    <div>
      <ComponentC />
      <Button>Hello</Button>
    </div>
  );
};
export default ComponentB;
