import { sortOptions } from "../data";

const SortButton = ({ sortOption, toggleSort, isToggled }) => {
  return (
    <li>
      <button onClick={() => toggleSort(sortOption.key)}>
        {isToggled ? `${sortOption.display}▾` : `${sortOption.display}▴`}
      </button>
    </li>
  );
};

export default SortButton;
