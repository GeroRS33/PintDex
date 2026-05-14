import React from 'react';
import { Star, ChevronRight } from 'lucide-react';
import '../styles/BarCard.css';

const BarCard = ({ business, actionIcon, onAction, onCardClick, hidePrice = false, isLarge = false }) => {
  return (
    <div className={`bar-card ${isLarge ? 'large' : ''}`} onClick={onCardClick}>
      <div className="bar-card-img">
        {business.images && business.images.length > 0 ? (
          <img src={business.images[0]} alt={business.name} />
        ) : (
          <div className="placeholder">No img</div>
        )}
      </div>
      <div className="bar-card-content">
        <h3>{business.name}</h3>
        <p className="category">{business.category}</p>
        <div className="bar-card-footer">
          <div className="ratings-group">
            <div className="rating">
              <Star size={12} fill="var(--accent-color)" color="var(--accent-color)" />
              <span>{business.ratings.overall}</span>
            </div>
            {business.ratings.ambient && (
              <div className="rating ambient">
                <img src="/assets/logos/icono_musica.svg" alt="Ambient" className="rating-icon" />
                <span>{business.ratings.ambient}</span>
              </div>
            )}
            {!hidePrice && (
              <div className="price-tag">
                Pinta: <span className="price-val">${business.pricePinta}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      {actionIcon ? (
        <button className="custom-action-btn" onClick={(e) => { e.stopPropagation(); onAction(); }}>
          {actionIcon}
        </button>
      ) : (
        <button className="ranking-action-btn" onClick={(e) => { e.stopPropagation(); onCardClick && onCardClick(); }}>
          <ChevronRight size={12} color="#000" strokeWidth={3} />
        </button>
      )}
    </div>
  );
};

export default BarCard;
