import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import BottomNav from '../components/BottomNav';
import ReviewModal from '../components/ReviewModal';
import { LogOut, Settings, Bell, CircleUser, Star, Edit2 } from 'lucide-react';
import axios from 'axios';
import '../styles/Profile.css';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const fetchMyReviews = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const res = await axios.get('https://pint-dex-back.vercel.app/api/reviews/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReviews(res.data);
    } catch (err) {
      console.error('Error fetching my reviews', err);
    }
  };

  useEffect(() => {
    fetchMyReviews();
  }, []);

  const handleEditReview = (review) => {
    setSelectedReview(review);
    setIsModalOpen(true);
  };

  const confirmDeleteReview = (review) => {
    setReviewToDelete(review);
    setShowDeleteModal(true);
  };

  const handleDeleteReview = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`https://pint-dex-back.vercel.app/api/reviews/${reviewToDelete._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShowDeleteModal(false);
      setReviewToDelete(null);
      fetchMyReviews();
      showToast('Reseña eliminada');
    } catch (err) {
      console.error('Error deleting review', err);
      showToast('Error al eliminar reseña');
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <CircleUser size={80} color="var(--accent-color)" strokeWidth={1} />
        <h2>{user?.name}</h2>
        <p className="role-badge">{user?.role === 'owner' ? 'Dueño de Bar' : 'Cervezero Experto'}</p>
      </div>

      <div className="profile-section">
        <h3 className="section-title">Mis reseñas ({reviews.length})</h3>
        <div className="profile-reviews-list">
          {reviews.length === 0 ? (
            <p className="empty-text">Aún no has escrito ninguna reseña.</p>
          ) : (
            reviews.map(rev => (
              <div className="profile-review-card" key={rev._id}>
                <div className="review-biz-info">
                  <span className="biz-name">{rev.businessId?.name}</span>
                  <div className="review-stars">
                    <Star size={14} fill="var(--accent-color)" color="var(--accent-color)" />
                    <span className="rating-val">{((rev.foodRating + rev.environmentRating + rev.beerDrinkRating + rev.priceRating) / 4).toFixed(1)}</span>
                  </div>
                </div>
                {rev.optionalComment && <p className="review-text">{rev.optionalComment}</p>}
                <div className="review-actions">
                  <button className="edit-review-btn" onClick={() => handleEditReview(rev)}>
                    <Edit2 size={14} /> Editar
                  </button>
                  <div className="action-divider"></div>
                  <button className="delete-review-btn" onClick={() => confirmDeleteReview(rev)}>
                    Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="profile-menu">
        <div className="menu-item">
          <Settings size={20} />
          <span>Configuración de cuenta</span>
        </div>
        <div className="menu-item logout" onClick={logout}>
          <LogOut size={20} />
          <span>Cerrar sesión</span>
        </div>
      </div>

      {selectedReview && (
        <ReviewModal 
          isOpen={isModalOpen}
          business={selectedReview.businessId}
          existingReview={selectedReview}
          onClose={() => setIsModalOpen(false)}
          onSuccess={(msg) => {
            fetchMyReviews();
            showToast(msg);
          }}
          onShowToast={showToast}
        />
      )}

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>¿Eliminar reseña?</h3>
            <p>¿Estás seguro que querés eliminar tu opinión? Esta acción no se puede deshacer.</p>
            <div className="modal-actions">
              <button className="btn-confirm-delete" onClick={handleDeleteReview}>Eliminar</button>
              <button className="btn-cancel-delete" onClick={() => setShowDeleteModal(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {toastMessage && <div className="custom-toast">{toastMessage}</div>}
      <BottomNav />
    </div>
  );
};

export default Profile;
