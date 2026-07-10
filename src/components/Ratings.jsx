import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faStarHalfAlt } from '@fortawesome/free-solid-svg-icons';

function Ratings({ rating }) {
  const fullStars = Math.floor(rating);
  const halfStar = !Number.isInteger(rating);

  return (
    <div className="ratings">
      {[...Array(fullStars)].map((_, index) => (
        <FontAwesomeIcon key={index} icon={faStar} className="star" />
      ))}
      {halfStar && <FontAwesomeIcon icon={faStarHalfAlt} className="star" />}
    </div>
  );
}

export default Ratings;
