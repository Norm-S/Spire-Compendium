import Card from "./Card";
import { ironclad, silent, defect, watcher, colorless, curses } from "../data";

const CardList = ({
  color,
  sortOption,
  isToggled,
  toggleUpgrades,
  isUpgradeCards,
  handleImageIndex,
  currentImageIndex,
  handlePreviousClick,
  handleNextClick,
}) => {
  let cards;

  switch (color) {
    case "red":
      cards = [...ironclad];
      break;
    case "green":
      cards = [...silent];
      break;
    case "blue":
      cards = [...defect];
      break;
    case "purple":
      cards = [...watcher];
      break;
    case "gray":
      cards = [...colorless];
      break;
    case "black":
      cards = [...curses];
  }

  const rarityMap = cards.map((card, i) => {
    if (card.rarity === "Common") return { i, value: 1 };
    if (card.rarity === "Uncommon") return { i, value: 2 };
    if (card.rarity === "Rare") return { i, value: 3 };
    return { i, value: 0 };
  });

  const typeMap = cards.map((card, i) => {
    if (card.type === "Power") return { i, value: 1 };
    if (card.type === "Skill") return { i, value: 2 };
    if (card.type === "Attack") return { i, value: 3 };
    return { i, value: 0 };
  });

  switch (sortOption) {
    case "rarity":
      rarityMap.sort((a, b) =>
        isToggled ? b.value - a.value : a.value - b.value,
      );
      cards = rarityMap.map((card) => cards[card.i]);
      break;
    case "type":
      typeMap.sort((a, b) =>
        isToggled ? b.value - a.value : a.value - b.value,
      );
      cards = typeMap.map((card) => cards[card.i]);
      break;
    case "cost":
      isUpgradeCards
        ? cards.sort((a, b) =>
            isToggled
              ? b.upgradedCost - a.upgradedCost
              : a.upgradedCost - b.upgradedCost,
          )
        : cards.sort((a, b) => (isToggled ? b.cost - a.cost : a.cost - b.cost));
      break;
    case "alpha":
      cards.sort((a, b) => (a.id < b.id ? -1 : 1));

      if (isToggled) cards.reverse();
  }

  const cardListElements = cards.map((card, index, arr) => (
    <Card
      key={card.id}
      toggleUpgrades={toggleUpgrades}
      isUpgradeCards={isUpgradeCards}
      card={card}
      arr={arr}
      handleImageIndex={handleImageIndex}
      currentImageIndex={currentImageIndex}
      handlePreviousClick={handlePreviousClick}
      handleNextClick={handleNextClick}
    />
  ));

  return <ul className="card-list">{cardListElements}</ul>;
};

export default CardList;
