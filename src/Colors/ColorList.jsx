import Color from "./Color";
import { toggleOptions } from "../data";

const ColorList = ({ toggleColor, activeColor }) => {
  const ColorOptions = toggleOptions.map((toggle) => (
    <Color
      key={toggle.key}
      toggle={toggle}
      toggleColor={toggleColor}
      activeColor={activeColor}
    />
  ));

  return (
    <div className="colors">
      <h5 className="colors__header">Filter by:</h5>
      <ul className="color-list">{ColorOptions}</ul>
    </div>
  );
};

export default ColorList;
