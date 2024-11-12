import { sortOptions } from "../data";
import SortButton from "./SortButton";

const SortSelections = ({ toggleSort, toggleUpgrades, isToggled }) => {
  const selectionTabs = sortOptions.map((sortOption) => (
    <SortButton
      key={sortOption.key}
      sortOption={sortOption}
      toggleSort={toggleSort}
      isToggled={isToggled}
    />
  ));

  return (
    <div className="sort-menu">
      <h5 className="colors__header">Sort by:</h5>
      <hr />
      <ul className="sort-options">{selectionTabs}</ul>
      <button onClick={() => toggleUpgrades()}>View Upgrade</button>
    </div>
  );
};

export default SortSelections;
