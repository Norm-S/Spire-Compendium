import { sortOptions } from "../data";

const SortButton = ({ sortOption, toggleSort }) => {
  const sort = sortOption.key;

  return (
    <li>
      <button onClick={() => toggleSort(sort)}>{sortOption.display}</button>
    </li>
  );
};

export default SortButton;
