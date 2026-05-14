import React, { useState, useEffect, useContext, useRef } from 'react';
import { X, Bookmark, Clock, Star, ChevronRight, Share2, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import ReviewModal from './ReviewModal';
import '../styles/BottomSheet.css';

const MenuModal = ({ images, onClose }) => (
  <div className="menu-modal-overlay" onClick={onClose}>
    <div className="menu-modal-content" onClick={e => e.stopPropagation()}>
      <button className="menu-close-btn" onClick={onClose}><X size={24} /></button>
      <h3>Menú del Local</h3>
      <div className="menu-scroll">
        {images && images.length > 0 ? (
          images.map((img, idx) => (
            <img key={idx} src={img} alt={`Menú ${idx + 1}`} className="menu-img" />
          ))
        ) : (
          <p className="menu-empty">No hay fotos del menú disponibles.</p>
        )}
      </div>
    </div>
  </div>
);

const BottomSheet = ({ business, onClose }) => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [userReview, setUserReview] = useState(null);
  const { user } = useContext(AuthContext);
  const carouselRef = useRef(null);

  useEffect(() => {
    setIsExpanded(false);
    setCurrentImgIndex(0);
    checkFavoriteStatus();
    checkUserReview();
  }, [business?._id]);

  const checkFavoriteStatus = async () => {
    const token = localStorage.getItem('token');
    if (!user || !token) return;
    try {
      const res = await axios.get('https://pint-dex-back.vercel.app/api/favorites', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const isFav = res.data.some(fav => fav.business._id === business._id);
      setIsFavorite(isFav);
    } catch (err) {
      console.error('Error checking favorite status', err);
    }
  };

  const checkUserReview = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const res = await axios.get('https://pint-dex-back.vercel.app/api/reviews/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const found = res.data.find(rev => rev.businessId?._id === business._id);
      setUserReview(found);
    } catch (err) {
      console.error('Error checking user review', err);
    }
  };

  const toggleFavorite = async (e) => {
    if (e) e.stopPropagation();
    if (!user) {
      showToast('Iniciá sesión para guardar favoritos');
      return;
    }
    const token = localStorage.getItem('token');
    const previousState = isFavorite;
    setIsFavorite(!isFavorite);

    try {
      if (previousState) {
        await axios.delete(`https://pint-dex-back.vercel.app/api/favorites/${business._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        showToast('Eliminado de guardados');
      } else {
        await axios.post(`https://pint-dex-back.vercel.app/api/favorites/${business._id}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        showToast('Guardado en favoritos');
      }
    } catch (err) {
      console.error('Error toggling favorite', err);
      setIsFavorite(previousState);
      showToast('Error al actualizar favoritos');
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleShare = async (e) => {
    if (e) e.stopPropagation();
    const shareData = {
      title: business.name,
      text: `${business.name} - ${business.address}`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing', err);
      }
    } else {
      navigator.clipboard.writeText(`${business.name} - ${business.address}`);
      showToast('Local copiado');
    }
  };

  const handleOpenMaps = (e) => {
    if (e) e.stopPropagation();
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address || business.name)}`;
    window.open(url, '_blank');
  };

  const handleNextImage = (e) => {
    if (e) e.stopPropagation();
    if (!carouselRef.current || !business.images || business.images.length === 0) return;
    const container = carouselRef.current;
    const nextIndex = (currentImgIndex + 1) % business.images.length;
    container.scrollTo({ left: nextIndex * container.offsetWidth, behavior: 'smooth' });
    setCurrentImgIndex(nextIndex);
  };

  const handleScroll = (e) => {
    const container = e.target;
    const index = Math.round(container.scrollLeft / container.offsetWidth);
    if (index !== currentImgIndex) setCurrentImgIndex(index);
  };

  if (!business) return null;

  return (
    <>
      <div className="bottom-sheet-overlay" onClick={onClose}>
        <div className={`bottom-sheet ${isExpanded ? 'expanded' : 'collapsed'}`} onClick={(e) => e.stopPropagation()}>
          <div className="sheet-handle-area" onClick={() => setIsExpanded(!isExpanded)}>
            <div className="sheet-handle"></div>
          </div>
          <button className="sheet-close-btn" onClick={onClose}><X size={20} /></button>
          <div className="sheet-content-scroll">
            <div className="sheet-carousel-wrapper">
              <div className="sheet-carousel" ref={carouselRef} onScroll={handleScroll}>
                {business.images && business.images.length > 0 ? (
                  business.images.map((img, i) => (
                    <div className="sheet-carousel-item" key={i}><img src={img} alt={`${business.name} ${i + 1}`} /></div>
                  ))
                ) : (
                  <div className="sheet-carousel-item placeholder">Sin imagen</div>
                )}
              </div>
              {business.images && business.images.length > 1 && (
                <>
                  <div className="carousel-dots">
                    {business.images.map((_, i) => (
                      <div key={i} className={`dot ${i === currentImgIndex ? 'active' : ''}`}></div>
                    ))}
                  </div>
                  <button className="carousel-next-btn" onClick={handleNextImage} style={{ pointerEvents: 'auto' }}><ChevronRight size={20} color="#fff" /></button>
                </>
              )}
            </div>

            <div className="sheet-header-info">
              <div className="header-title-row">
                <h1 className="business-name">{business.name}</h1>
                <div className="header-actions">
                  <button className="fav-btn" onClick={handleShare}>
                    <Share2 size={20} color="#fff" />
                  </button>
                  <button className="fav-btn" onClick={toggleFavorite}>
                    <Bookmark size={22} color={isFavorite ? "var(--accent-color)" : "#fff"} fill={isFavorite ? "var(--accent-color)" : "transparent"} />
                  </button>
                </div>
              </div>

              <div className="business-address-row">
                <img src="/assets/logos/icono_direccion.svg" alt="Dirección" className="address-icon" />
                <span className="address-text">{business.address?.split(',')[0]}</span>
              </div>

              <div className="business-status-row">
                <div className={`status-indicator ${business.isOpen ? 'open' : 'closed'}`}>
                  <span className="status-icon"></span>
                  <span className="status-text">{business.isOpen ? 'Abierto ahora' : 'Cerrado'}</span>
                </div>
              </div>
            </div>

            <div className="cards-row">
              <div className="card pinta-card">
                <div className="pinta-icon">
                  <img src="/assets/logos/icono_cerveza.svg" alt="Pinta" />
                </div>
                <div className="pinta-info">
                  <span className="pinta-label">Pinta más barata</span>
                  <span className="pinta-price">${business.pricePinta || '---'}</span>
                </div>
              </div>

              <div className="card menu-card" onClick={() => setShowMenu(true)}>
                <span className="menu-label">Ver menú</span>
              </div>
            </div>

            {!isExpanded && (
              <div className="sheet-ver-mas-container">
                <button className="btn-ver-mas" onClick={() => setIsExpanded(true)}>Ver más detalles</button>
              </div>
            )}

            <div className="card ratings-block-card" onClick={() => navigate(`/reviews/${business._id}`)}>
              <div className="ratings-left">
                <span className="ratings-title">Rating total</span>
                <span className="ratings-big-number">{business.totalRating || '---'}</span>
                <div className="ratings-stars">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={14} fill={business.totalRating >= s ? 'var(--accent-color)' : 'none'} color="var(--accent-color)" />
                  ))}
                </div>
                <span className="ratings-count">Ver opiniones</span>
              </div>

              <div className="ratings-right">
                <div className="breakdown-row">
                  <img src="/assets/logos/icono_comida.svg" alt="Comida" className="breakdown-icon" />
                  <div className="breakdown-bar-bg"><div className="breakdown-bar-fill" style={{ width: `${((business.ratings?.food || 0) / 5) * 100}%`, backgroundColor: '#236CAB' }}></div></div>
                  <span className="breakdown-value">{business.ratings?.food || '---'}</span>
                </div>
                <div className="breakdown-row">
                  <img src="/assets/logos/icono_cerveza.svg" alt="Bebida" className="breakdown-icon" />
                  <div className="breakdown-bar-bg"><div className="breakdown-bar-fill" style={{ width: `${((business.ratings?.beerDrink || 0) / 5) * 100}%`, backgroundColor: '#FFCC4D' }}></div></div>
                  <span className="breakdown-value">{business.ratings?.beerDrink || '---'}</span>
                </div>
                <div className="breakdown-row">
                  <img src="/assets/logos/icono_musica.svg" alt="Ambiente" className="breakdown-icon" />
                  <div className="breakdown-bar-bg"><div className="breakdown-bar-fill" style={{ width: `${((business.ratings?.environment || 0) / 5) * 100}%`, backgroundColor: '#428E40' }}></div></div>
                  <span className="breakdown-value">{business.ratings?.environment || '---'}</span>
                </div>
                <div className="breakdown-row">
                  <img src="/assets/logos/icono_precio.svg" alt="Precio" className="breakdown-icon" />
                  <div className="breakdown-bar-bg"><div className="breakdown-bar-fill" style={{ width: `${((business.ratings?.price || 0) / 5) * 100}%`, backgroundColor: '#F4900C' }}></div></div>
                  <span className="breakdown-value">{business.ratings?.price || '---'}</span>
                </div>
              </div>
            </div>

            <div className="card info-block-card">
              <div className="info-col">
                <div className="info-col-icon"><Clock size={20} color="var(--text-muted)" /></div>
                <div className="info-col-texts">
                  <span className="info-col-title">Horarios</span>
                  <span className="info-col-value">{business.openHours || '---'}</span>
                </div>
              </div>
              <div className="info-divider"></div>
              <div className="info-col">
                <div className="info-col-icon">
                  <img src="/assets/logos/icono_comida.svg" alt="Cocina" />
                </div>
                <div className="info-col-texts">
                  <span className="info-col-title">Categoría</span>
                  <span className="info-col-value">{business.category || 'Bar'}</span>
                </div>
              </div>
            </div>

            <div className="bottom-action-buttons">
              <button className="btn-primary" onClick={() => setIsReviewModalOpen(true)}>
                {userReview ? 'Editar reseña' : 'Agregar reseña'}
              </button>
              <button className="btn-secondary" onClick={handleOpenMaps}>Cómo llegar</button>
            </div>
          </div>
        </div>
      </div>

      {toastMessage && <div className="custom-toast">{toastMessage}</div>}

      {showMenu && <MenuModal images={business.menuImages} onClose={() => setShowMenu(false)} />}

      <ReviewModal
        isOpen={isReviewModalOpen}
        business={business}
        existingReview={userReview}
        onClose={() => setIsReviewModalOpen(false)}
        onSuccess={(msg) => {
          checkUserReview();
          showToast(msg);
        }}
        onShowToast={showToast}
      />
    </>
  );
};

export default BottomSheet;
