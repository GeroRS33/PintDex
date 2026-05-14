import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star } from 'lucide-react';
import axios from 'axios';
import '../styles/ReviewsView.css';

const ReviewsView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    
    const fetchData = async () => {
      try {
        const res = await axios.get(`https://pint-dex-back.vercel.app/api/reviews/business/${id}`);
        setBusiness(res.data.business);
        setReviews(res.data.reviews);
      } catch (err) {
        console.error('Error fetching reviews data', err);
        // Business remains null if 404, showing error state
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="loading-state">Cargando opiniones...</div>;
  if (!business) return <div className="error-state">Local no encontrado</div>;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 1) return 'Hoy';
    if (diffDays < 7) return `Hace ${diffDays} días`;
    if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
    return date.toLocaleDateString();
  };

  return (
    <div className="reviews-page">
      <div className="reviews-header">
        <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft size={28} /></button>
        <h1>Opiniones - <span style={{ color: 'var(--accent-color)' }}>{business.name}</span></h1>
        <div style={{ width: 28 }}></div>
      </div>

      <div className="reviews-content">
        <div className="rating-summary-card">
          <div className="summary-left">
            <span className="big-rating">{business.totalRating || 0}</span>
            <div className="stars-row">
              {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} size={14} fill={business.totalRating >= s ? 'var(--accent-color)' : 'none'} color="var(--accent-color)" />
              ))}
            </div>
            <span className="reviews-count">({reviews.length} opiniones)</span>
          </div>
          <div className="summary-right">
            {[5, 4, 3, 2, 1].map(star => {
              const count = reviews.filter(r => Math.round((r.foodRating + r.environmentRating + r.beerDrinkRating + r.priceRating) / 4) === star).length;
              const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
              return (
                <div className="distribution-row" key={star}>
                  <span className="star-num">{star} <Star size={10} fill="var(--accent-color)" color="var(--accent-color)" /></span>
                  <div className="bar-bg"><div className="bar-fill" style={{ width: `${percentage}%` }}></div></div>
                  <span className="perc">{Math.round(percentage)}%</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="reviews-list">
          {reviews.length === 0 ? (
            <p className="empty-reviews">Todavía no hay opiniones para este lugar</p>
          ) : (
            reviews.map(review => (
              <div className="review-card" key={review._id}>
                <div className="review-card-header">
                  <div className="user-info">
                    <div className="avatar">{review.userId?.name?.[0] || 'U'}</div>
                    <div className="name-date">
                      <span className="username">@{review.userId?.username || 'usuario'}</span>
                      <span className="date">{formatDate(review.createdAt)}</span>
                    </div>
                  </div>
                  <div className="review-stars">
                    {[1, 2, 3, 4, 5].map(s => {
                      const avg = (review.foodRating + review.environmentRating + review.beerDrinkRating + review.priceRating) / 4;
                      return <Star key={s} size={12} fill={avg >= s ? 'var(--accent-color)' : 'none'} color="var(--accent-color)" />;
                    })}
                  </div>
                </div>

                <div className="review-breakdown">
                  <div className="breakdown-item">
                    <span>Comida</span>
                    <div className="mini-bar-bg"><div className="mini-bar-fill" style={{ width: `${(review.foodRating/5)*100}%`, backgroundColor: '#236CAB' }}></div></div>
                  </div>
                  <div className="breakdown-item">
                    <span>Ambiente</span>
                    <div className="mini-bar-bg"><div className="mini-bar-fill" style={{ width: `${(review.environmentRating/5)*100}%`, backgroundColor: '#428E40' }}></div></div>
                  </div>
                  <div className="breakdown-item">
                    <span>Bebida</span>
                    <div className="mini-bar-bg"><div className="mini-bar-fill" style={{ width: `${(review.beerDrinkRating/5)*100}%`, backgroundColor: '#FFCC4D' }}></div></div>
                  </div>
                  <div className="breakdown-item">
                    <span>Precio</span>
                    <div className="mini-bar-bg"><div className="mini-bar-fill" style={{ width: `${(review.priceRating/5)*100}%`, backgroundColor: '#F4900C' }}></div></div>
                  </div>
                </div>

                {review.optionalComment && <p className="review-comment">{review.optionalComment}</p>}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewsView;
