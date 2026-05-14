import React, { useState, useEffect } from 'react';
import { X, MessageSquarePlus } from 'lucide-react';
import axios from 'axios';
import '../styles/ReviewModal.css';

const ReviewModal = ({ business, isOpen, onClose, existingReview = null, onSuccess, onShowToast }) => {
  const [foodRating, setFoodRating] = useState(5);
  const [environmentRating, setEnvironmentRating] = useState(5);
  const [beerDrinkRating, setBeerDrinkRating] = useState(5);
  const [priceRating, setPriceRating] = useState(5);
  const [comment, setComment] = useState('');
  const [showComment, setShowComment] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (existingReview) {
      setFoodRating(existingReview.foodRating);
      setEnvironmentRating(existingReview.environmentRating);
      setBeerDrinkRating(existingReview.beerDrinkRating);
      setPriceRating(existingReview.priceRating);
      setComment(existingReview.optionalComment || '');
      if (existingReview.optionalComment) setShowComment(true);
    }
  }, [existingReview]);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        if (onShowToast) onShowToast('Debes iniciar sesión para reseñar');
        setLoading(false);
        return;
      }

      const reviewData = {
        businessId: business._id,
        foodRating,
        environmentRating,
        beerDrinkRating,
        priceRating,
        optionalComment: comment
      };

      if (existingReview) {
        await axios.put(`https://pint-dex-back.vercel.app/api/reviews/${existingReview._id}`, reviewData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('https://pint-dex-back.vercel.app/api/reviews', reviewData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      const successMsg = existingReview ? 'Reseña actualizada' : 'Reseña publicada';
      if (onSuccess) onSuccess(successMsg);
      onClose();
    } catch (err) {
      console.error('Error posting review', err);
      if (onShowToast) onShowToast('Error al publicar la reseña');
    } finally {
      setLoading(false);
    }
  };

  const RatingSlider = ({ label, value, onChange, icon }) => (
    <div className="rating-slider-item">
      <div className="slider-header">
        <div className="slider-label-group">
          <div className="slider-icon-box">{icon}</div>
          <span className="slider-label">{label}</span>
        </div>
        <div className="slider-value">{value} <span>5</span></div>
      </div>
      <input 
        type="range" 
        min="1" 
        max="5" 
        step="1" 
        value={value} 
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="rating-range"
      />
      <div className="range-steps">
        {[1, 2, 3, 4, 5].map(step => (
          <div key={step} className={`step-dot ${value >= step ? 'active' : ''}`}></div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="review-modal-overlay">
      <div className="review-modal-content">
        <div className="modal-header">
          <button className="back-btn" onClick={onClose}><X size={24} /></button>
          <h2>{existingReview ? 'Editar reseña' : 'Agregar reseña'}</h2>
          <div style={{ width: 24 }}></div>
        </div>

        <div className="modal-body">
          <p className="subtitle">Tu reseña ayuda a otros 🍺</p>

          <div className="sliders-container">
            <RatingSlider 
              label="Comida" 
              value={foodRating} 
              onChange={setFoodRating}
              icon={<img src="/assets/logos/icono_comida.svg" alt="" />}
            />
            <RatingSlider 
              label="Ambiente" 
              value={environmentRating} 
              onChange={setEnvironmentRating}
              icon={<img src="/assets/logos/icono_musica.svg" alt="" />}
            />
            <RatingSlider 
              label="Bebida / Cerveza" 
              value={beerDrinkRating} 
              onChange={setBeerDrinkRating}
              icon={<img src="/assets/logos/icono_cerveza.svg" alt="" />}
            />
            <RatingSlider 
              label="Precio" 
              value={priceRating} 
              onChange={setPriceRating}
              icon={<div className="price-icon">$</div>}
            />
          </div>

          {!showComment ? (
            <button className="add-comment-btn" onClick={() => setShowComment(true)}>
              <span>+</span> Agregar comentario (opcional)
            </button>
          ) : (
            <textarea 
              className="comment-textarea"
              placeholder="Escribe tu opinión aquí..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              autoFocus
            ></textarea>
          )}
        </div>

        <div className="modal-footer">
          <button 
            className="btn-primary publish-btn" 
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Publicando...' : (existingReview ? 'Guardar cambios' : 'Publicar reseña')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
