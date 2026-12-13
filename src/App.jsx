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
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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

  const handleImageIndex = (arr, id) =>
    setCurrentImageIndex(arr.findIndex((card) => card.id === id));

  const handlePreviousClick = (arr) =>
    setCurrentImageIndex(
      currentImageIndex === 0 ? arr.length - 1 : currentImageIndex - 1,
    );

  const handleNextClick = (arr) =>
    setCurrentImageIndex((currentImageIndex + 1) % arr.length);

  return (
    <div className="App">
      <ColorList toggleColor={toggleColor} activeColor={color} />
      <SortSelections
        toggleSort={toggleSort}
        toggleUpgrades={toggleUpgrades}
        isToggled={isToggled}
        isUpgradeCards={isUpgradeCards}
        activeColor={color}
        activeSort={sortOption}
      />
      <CardList
        color={color}
        sortOption={sortOption}
        isToggled={isToggled}
        toggleUpgrades={toggleUpgrades}
        isUpgradeCards={isUpgradeCards}
        handleImageIndex={handleImageIndex}
        currentImageIndex={currentImageIndex}
        handlePreviousClick={handlePreviousClick}
        handleNextClick={handleNextClick}
      />
    </div>
  );
};

export default App;
