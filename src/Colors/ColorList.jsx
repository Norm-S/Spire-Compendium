import Color from "./Color";
import { toggleOptions } from "../data";

const ColorList = ({ toggleColor }) => {
  const ColorOptions = toggleOptions.map((toggle) => (
    <Color key={toggle.key} toggle={toggle} toggleColor={toggleColor} />
  ));

  return (
    <div className="colors">
      <h5 className="colors__header">Filter by:</h5>
      <hr />
      <ul className="color-list">{ColorOptions}</ul>
    </div>
  );
};

export default ColorList;
