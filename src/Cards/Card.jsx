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
}) => {
  const { isOpen, openModal, closeModal, modalRef } = useModal();

  return (
    <li className="card">
      {isUpgradeCards && upgradedImageSrc ? (
        <img src={`src/${upgradedImageSrc}`} alt={id} onClick={openModal} />
      ) : (
        <img src={`src/${imageSrc}`} alt={id} onClick={openModal} />
      )}
      {isOpen && (
        <div ref={modalRef} className="modal">
          {isUpgradeCards && upgradedImageSrc ? (
            <img src={`src/${upgradedImageSrc}`} alt={id} onClick={openModal} />
          ) : (
            <img src={`src/${imageSrc}`} alt={id} onClick={openModal} />
          )}
          <span>
            <input
              type="checkbox"
              checked={isUpgradeCards}
              onChange={() => toggleUpgrades()}
            />
            View Upgrade
          </span>
        </div>
      )}
    </li>
  );
};

export default Card;
