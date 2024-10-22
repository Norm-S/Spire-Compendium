const Color = ({ toggle, toggleColor }) => {
  const option = toggle.key;

  return (
    <li>
      <button onClick={() => toggleColor(option)}>{toggle.display}</button>
    </li>
  );
};

export default Color;
