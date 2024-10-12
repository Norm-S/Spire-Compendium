import { useState } from "react";
import "./App.css";
import ColorList from "./Colors/ColorList";
import { ironclad, silent, defect, watcher, colorless, curses } from "./data";

const App = () => {
  const [color, setColor] = useState(null);

  const [cards, setCards] = useState([]);
  /* const [selectedSort, setSelectedSort] = useState([]); */

  const toggleColor = (selectedColor) => {
    setColor(selectedColor);
    console.log(selectedColor);

    switch (selectedColor) {
      case "red":
        setCards([...ironclad]);
        break;
      case "green":
        setCards([...silent]);
        break;
      case "blue":
        setCards([...defect]);
        break;
      case "purple":
        setCards([...watcher]);
        break;
      case "colorless":
        setCards([...colorless]);
        break;
      case "curses":
        setCards([...curses]);
        break;
      default:
        setCards([...ironclad]);
    }
  };

  return (
    <div className="app">
      <ColorList toggleColor={toggleColor} />
      {/*<Cards cards={cards} />*/}
    </div>
  );
};

export default App;
