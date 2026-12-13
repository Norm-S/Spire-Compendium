import useModal from "../hooks/useModal";

const Card = ({
  toggleUpgrades,
  isUpgradeCards,
  card: {
    id,
    rarity,
    type,
    cost,
    imageSrc,
    upgradedCost,
    upgradedImageSrc,
    keywords,
  },
  arr,
  handleImageIndex,
  currentImageIndex,
  handlePreviousClick,
  handleNextClick,
}) => {
  const { isOpen, openModal, closeModal, modalRef } = useModal();

  return (
    <li className="card">
      {isUpgradeCards && upgradedImageSrc ? (
        <img
          src={`src/${upgradedImageSrc}`}
          alt={id}
          onClick={() => {
            handleImageIndex(arr, id);
            openModal();
          }}
        />
      ) : (
        <img
          src={`src/${imageSrc}`}
          alt={id}
          onClick={() => {
            handleImageIndex(arr, id);
            openModal();
          }}
        />
      )}

      {isOpen && (
        <div ref={modalRef} className="modal">
          <button
            className="nav-button left"
            onClick={() => handlePreviousClick(arr)}
          >
            &lt;
          </button>
          {arr.map((card, i) => (
            <img
              src={
                isUpgradeCards && card.upgradedImageSrc
                  ? `src/${card.upgradedImageSrc}`
                  : `src/${card.imageSrc}`
              }
              alt={card.id}
              className={currentImageIndex === i ? "block" : "hidden"}
              key={card.id}
              onClick={openModal}
            />
          ))}
          <button
            className="nav-button right"
            onClick={() => handleNextClick(arr)}
          >
            &gt;
          </button>
          {isUpgradeCards ? (
            <span style={{ color: `#ffd51a` }}>
              <input
                style={{ accentColor: `#ffd51a` }}
                type="checkbox"
                checked={isUpgradeCards}
                onChange={() => toggleUpgrades()}
              />
              View Upgrade
            </span>
          ) : (
            <span>
              <input
                type="checkbox"
                checked={isUpgradeCards}
                onChange={() => toggleUpgrades()}
              />
              View Upgrade
            </span>
          )}
        </div>
      )}
    </li>
  );
};

export default Card;
