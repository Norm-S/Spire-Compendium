import { useState } from "react";
import "./App.css";
import ColorList from "./Colors/ColorList";
import CardList from "./Cards/CardList";
import SortSelections from "./SortSelections/SortSelections";

const App = () => {
  const [color, setColor] = useState(null);

  /* const [cards, setCards] = useState([]); */
  const [sortOption, setSortOption] = useState([]);
  const [isUpgradeCards, setIsUpgradeCards] = useState(false);

  const toggleColor = (selectedColor) => setColor(selectedColor);

  const toggleSort = (selectedSort) => setSortOption(selectedSort);

  const toggleUpgrades = () => setIsUpgradeCards(!isUpgradeCards);

  return (
    <div className="app">
      <ColorList toggleColor={toggleColor} />
      <SortSelections toggleSort={toggleSort} toggleUpgrades={toggleUpgrades} />
      <CardList
        color={color}
        sortOption={sortOption}
        isUpgradeCards={isUpgradeCards}
      />
    </div>
  );
};

export default App;
