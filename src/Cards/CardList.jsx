import Card from "./Card";
import { ironclad, silent, defect, watcher, colorless, curses } from "../data";

const CardList = ({ color, sortOption, isUpgradeCards }) => {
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
    case "colorless":
      cards = [...colorless];
      break;
    case "curses":
      cards = [...curses];
      break;
    default:
      cards = [...ironclad];
  }

  const rarityMap = cards.map((card, i) => {
    if (card.rarity === "Common") return { i, value: 1 };
    if (card.rarity === "Uncommon") return { i, value: 2 };
    if (card.rarity === "Rare") return { i, value: 3 };
    return { i, value: 0 };
  });

  const typeMap = cards.map((card, i) => {
    if (card.type === "Skill") return { i, value: 1 };
    if (card.type === "Power") return { i, value: 2 };
    if (card.type === "Attack") return { i, value: 3 };
    return { i, value: 0 };
  });

  switch (sortOption) {
    case "rarity":
      rarityMap.sort((a, b) => a.value - b.value);
      cards = rarityMap.map((card) => cards[card.i]);
      break;
    case "type":
      typeMap.sort((a, b) => a.value - b.value);
      cards = typeMap.map((card) => cards[card.i]);
      break;
    case "cost":
      cards.sort((a, b) => a.cost - b.cost);
      break;
    case "a-z":
      cards.sort((a, b) => {
        if (a.id < b.id) return -1;
        if (b.id > a.id) return 1;
        return 0;
      });
      break;
    default:
      rarityMap.sort((a, b) => a.value - b.value);
      cards = rarityMap.map((card) => cards[card.i]);
  }

  const cardListElements = cards.map((card) => (
    <Card key={card.id} isUpgradeCards={isUpgradeCards} card={card} />
  ));
  return <ul className="card-list">{cardListElements}</ul>;
};

export default CardList;
