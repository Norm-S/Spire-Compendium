import useModal from "../hooks/useModal";

const BASE_URL = import.meta.env.BASE_URL;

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
          src={`${BASE_URL}${upgradedImageSrc}`}
          alt={id}
          onClick={() => {
            handleImageIndex(arr, id);
            openModal();
          }}
        />
      ) : (
        <img
          src={`${BASE_URL}${imageSrc}`}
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
                  ? `${BASE_URL}${card.upgradedImageSrc}`
                  : `${BASE_URL}${card.imageSrc}`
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
