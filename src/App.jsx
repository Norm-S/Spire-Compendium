import { useState } from "react";
import "./App.css";
import ColorList from "./Colors/ColorList";
import CardList from "./Cards/CardList";
import SortSelections from "./SortSelections/SortSelections";

const App = () => {
  const [color, setColor] = useState("red");
  const [sortOption, setSortOption] = useState("rarity");
  const [isToggled, setIsToggled] = useState(false);
  const [isUpgradeCards, setIsUpgradeCards] = useState(false);

  const toggleColor = (selectedColor) => setColor(selectedColor);

  const toggleSort = (selectedSort) => {
    if (selectedSort === sortOption) {
      setIsToggled(!isToggled);
    } else {
      setIsToggled(false);
    }
    setSortOption(selectedSort);
  };

  const toggleUpgrades = () => setIsUpgradeCards(!isUpgradeCards);

  return (
    <div className="App">
      <ColorList toggleColor={toggleColor} />
      <SortSelections
        toggleSort={toggleSort}
        toggleUpgrades={toggleUpgrades}
        isToggled={isToggled}
        isUpgradeCards={isUpgradeCards}
      />
      <CardList
        color={color}
        sortOption={sortOption}
        isToggled={isToggled}
        toggleUpgrades={toggleUpgrades}
        isUpgradeCards={isUpgradeCards}
      />
    </div>
  );
};

export default App;
