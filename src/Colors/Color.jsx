const Color = ({ toggle, toggleColor }) => {
  const option = toggle.key;
  const backgroundColor = toggle.background;

  return (
    <li>
      <button
        style={{ backgroundColor: `${backgroundColor}` }}
        onClick={() => toggleColor(option)}
      >
        {toggle.display}
      </button>
    </li>
  );
};

export default Color;
