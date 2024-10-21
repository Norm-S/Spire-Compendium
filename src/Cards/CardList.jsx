import Card from "./Card";
import { ironclad, silent, defect, watcher, colorless, curses } from "../data";

const CardList = ({ color }) => {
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

  const cardListElements = cards.map((card) => (
    <Card key={card.id} card={card} />
  ));
  return <ul className="card-list">{cardListElements}</ul>;
};

export default CardList;
