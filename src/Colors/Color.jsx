const Color = ({ toggle, toggleColor }) => {
  const option = toggle.key;

  return (
    <div>
      <button onClick={() => toggleColor(option)}>{toggle.display}</button>
    </div>
  );
};

export default Color;
