import { useState } from "react";
import "./App.css";
import ColorList from "./Colors/ColorList";
import CardList from "./Cards/CardList";

const App = () => {
  const [color, setColor] = useState(null);

  /* const [cards, setCards] = useState([]); */
  /* const [selectedSort, setSelectedSort] = useState([]); */

  const toggleColor = (selectedColor) => {
    setColor(selectedColor);
  };

  return (
    <div className="app">
      <ColorList toggleColor={toggleColor} />
      <CardList color={color} />
    </div>
  );
};

export default App;
