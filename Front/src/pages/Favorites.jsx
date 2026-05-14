import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import BottomNav from '../components/BottomNav';
import BarCard from '../components/BarCard';
import { BookmarkMinus, Bookmark } from 'lucide-react';
import '../styles/ListViews.css';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [userReviews, setUserReviews] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        // Fetch favorites
        const favsRes = await axios.get('https://pint-dex-back.vercel.app/api/favorites', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Fetch user reviews to show smart rating
        const reviewsRes = await axios.get('https://pint-dex-back.vercel.app/api/reviews/me', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setFavorites(favsRes.data);
        setUserReviews(reviewsRes.data);
      } catch (err) {
        console.error('Error fetching favorites data', err);
      }
    };
    fetchData();
  }, []);

  const handleCardClick = (id) => {
    navigate(`/?biz=${id}`);
  };

  const handleRemove = async (businessId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`https://pint-dex-back.vercel.app/api/favorites/${businessId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFavorites(favorites.filter(fav => fav.business._id !== businessId));
    } catch (err) {
      console.error('Error removing favorite', err);
    }
  };

  return (
    <div className="list-view-container">
      <div className="list-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
          <Bookmark size={28} color="var(--accent-color)" fill="var(--accent-color)" />
          <h1 style={{ margin: 0 }}>Tus Guardados</h1>
        </div>
        <p className="subtitle">Tienes {favorites.length} {favorites.length === 1 ? 'lugar' : 'lugares'} Guardados</p>
      </div>
      <div className="list-content">
        {favorites.length === 0 ? (
          <p className="empty-state">No tienes lugares guardados aún.</p>
        ) : (
          favorites.map(fav => {
            // Smart rating logic
            const userReview = userReviews.find(r => r.businessId?._id === fav.business?._id);
            const displayBusiness = {
              ...fav.business,
              pricePinta: fav.business.cheapestBeerPrice,
              ratings: {
                ...fav.business.ratings,
                overall: userReview ? userReview.totalRating || userReview.foodRating : fav.business.totalRating,
                ambient: fav.business.ratings?.environment
              }
            };

            return (
              <BarCard 
                key={fav._id} 
                business={displayBusiness} 
                isLarge={true}
                hidePrice={true}
                actionIcon={<BookmarkMinus size={18} color="var(--accent-color)" />}
                onAction={() => handleRemove(fav.business._id)}
                onCardClick={() => handleCardClick(fav.business._id)}
              />
            );
          })
        )}
      </div>
      <BottomNav />
    </div>
  );
};

export default Favorites;
