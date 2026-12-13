import { sortOptions } from "../data";
import SortButton from "./SortButton";

const SortSelections = ({
  toggleSort,
  toggleUpgrades,
  isToggled,
  isUpgradeCards,
  activeColor,
  activeSort,
}) => {
  const selectionTabs = sortOptions.map((sortOption) => (
    <SortButton
      key={sortOption.key}
      sortOption={sortOption}
      toggleSort={toggleSort}
      isToggled={isToggled}
      activeColor={activeColor}
      activeSort={activeSort}
    />
  ));

  return (
    <div className="sort-menu">
      <h5 className="colors__header">Sort by:</h5>
      <ul className="sort-options">{selectionTabs}</ul>
      {isUpgradeCards ? (
        <span style={{ color: `#ffd51a` }}>
          <input
            style={{ accentColor: `#ffd51a` }}
            type="checkbox"
            checked={isUpgradeCards}
            onChange={() => toggleUpgrades()}
          />
          View Upgrade
        </span>
      ) : (
        <span>
          <input
            type="checkbox"
            checked={isUpgradeCards}
            onChange={() => toggleUpgrades()}
          />
          View Upgrade
        </span>
      )}
    </div>
  );
};

export default SortSelections;
