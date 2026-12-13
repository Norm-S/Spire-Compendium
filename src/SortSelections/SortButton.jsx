import { toggleOptions } from "../data";

const SortButton = ({
  sortOption,
  toggleSort,
  isToggled,
  activeColor,
  activeSort,
}) => {
  let background = toggleOptions.find(
    (options) => options.key === activeColor,
  ).background;
  return (
    <li>
      {sortOption.key === activeSort ? (
        <button
          style={{ color: `#ffd51a`, backgroundColor: `${background}` }}
          onClick={() => toggleSort(sortOption.key)}
        >
          {isToggled ? `${sortOption.display}▾` : `${sortOption.display}▴`}
        </button>
      ) : (
        <button
          style={{ backgroundColor: `${background}` }}
          onClick={() => toggleSort(sortOption.key)}
        >
          {isToggled ? `${sortOption.display}▾` : `${sortOption.display}▴`}
        </button>
      )}
    </li>
  );
};

export default SortButton;
