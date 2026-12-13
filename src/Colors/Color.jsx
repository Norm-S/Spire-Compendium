const Color = ({ toggle, toggleColor, activeColor }) => {
  const option = toggle.key;
  const background = toggle.background;

  return (
    <li>
      {option === activeColor ? (
        <button
          style={{ color: `#ffd51a`, backgroundColor: `${background}` }}
          onClick={() => toggleColor(option)}
        >
          {toggle.display}
        </button>
      ) : (
        <button
          style={{ backgroundColor: `${background}` }}
          onClick={() => toggleColor(option)}
        >
          {toggle.display}
        </button>
      )}
    </li>
  );
};

export default Color;
