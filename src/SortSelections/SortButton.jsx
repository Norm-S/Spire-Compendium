import { toggleOptions } from "../data";

const SortButton = ({ sortOption, toggleSort, isToggled, color }) => {
  let background = toggleOptions.find(
    (options) => options.key === color,
  ).background;
  return (
    <li>
      <button
        style={{ backgroundColor: `${background}` }}
        onClick={() => toggleSort(sortOption.key)}
      >
        {isToggled ? `${sortOption.display}▾` : `${sortOption.display}▴`}
      </button>
    </li>
  );
};

export default SortButton;
