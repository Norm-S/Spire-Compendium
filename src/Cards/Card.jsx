const Card = ({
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
    <img src={`src/${imageSrc}`} alt={id} />
  </li>
);
export default Card;
