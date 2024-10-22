const Card = ({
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
}) => (
  <li className="card">
    {isUpgradeCards && upgradedImageSrc ? (
      <img src={`src/${upgradedImageSrc}`} alt={id} />
    ) : (
      <img src={`src/${imageSrc}`} alt={id} />
    )}
  </li>
);
export default Card;
