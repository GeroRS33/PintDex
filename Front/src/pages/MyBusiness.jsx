import React, { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, TrendingUp, MapPin, Heart, Share2, LogOut, Trash2 } from 'lucide-react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import BottomNav from '../components/BottomNav';
import '../styles/MyBusiness.css';

const MyBusiness = () => {
  const { logout } = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [realReviews, setRealReviews] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('https://pint-dex-back.vercel.app/api/reviews/business/6a04eb500010b02a78e6a42d');
        setBusiness(res.data.business);
        setRealReviews(res.data.reviews);
      } catch (err) {
        console.error('Error fetching business data', err);
      }
    };
    fetchData();
  }, []);

  const handleViewPublicProfile = () => {
    navigate('/?biz=6a04eb500010b02a78e6a42d');
  };

  // Mock data for demo
  const stats = [
    { label: 'Visitas', value: '1.2k', icon: <TrendingUp size={16} /> },
    { label: 'Clicks Maps', value: '450', icon: <MapPin size={16} /> },
    { label: 'Favoritos', value: '128', icon: <Heart size={16} /> },
    { label: 'Compartidos', value: '85', icon: <Share2 size={16} /> }
  ];

  const chartData = [40, 70, 45, 90, 65, 80, 50]; // Percentages for bars

  const reviews = [
    { user: 'Juan Pérez', date: 'Hace 2 días', text: 'La mejor IPA de la zona. El ambiente es increíble.', rating: 5 },
    { user: 'María G.', date: 'Hace 1 semana', text: 'Precios razonables y buena música.', rating: 4 }
  ];

  const handleDeleteBusiness = () => {
    // Mock deletion
    setShowModal(false);
    alert('Funcionalidad de demo: El negocio ha sido marcado para eliminación.');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-title-container">
          <div className="header-icon-custom"></div>
          <h1>Mi Negocio</h1>
        </div>
      </div>

      <div className="business-summary-card">
        <img src={business?.images?.[0] || "/assets/places/bar_01_place_01.jpg"} alt={business?.name || "Mala Fama"} />
        <div className="business-info">
          <h2>{business?.name || "Mala Fama"}</h2>
          <p>{business?.address || "Maldonado 1920, Montevideo"}</p>
          <div className="rating-badge">
            <Star size={14} fill="currentColor" />
            <span>{business?.totalRating || "---"}</span>
          </div>
        </div>
      </div>

      <button className="btn-outline" onClick={handleViewPublicProfile}>
        Ver perfil público
      </button>

      <div style={{ marginTop: 32, marginBottom: 16 }}>
        <h3 style={{ fontSize: 18 }}>Estadísticas de la semana</h3>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="label">{stat.label}</div>
            <div className="value">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="chart-container">
        <div className="chart-header">
          <h3>Visualizaciones</h3>
          <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>Últimos 7 días</span>
        </div>
        <div className="simulated-chart">
          {chartData.map((height, index) => (
            <div 
              key={index} 
              className={`chart-bar ${index === 3 ? 'active' : ''}`} 
              style={{ height: `${height}%` }}
            ></div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, color: 'var(--text-muted)', fontSize: 10 }}>
          <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
        </div>
      </div>

      <div className="reviews-section">
        <h3>Últimas opiniones ({realReviews.length})</h3>
        {realReviews.length === 0 ? (
          <p className="empty-text">Aún no hay opiniones de clientes.</p>
        ) : (
          realReviews.slice(0, 3).map((review, index) => (
            <div key={index} className="mini-review">
              <div className="review-header">
                <span className="review-user">@{review.userId?.username || 'usuario'}</span>
                <span className="review-date">
                  {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              {review.optionalComment && <p className="review-text">{review.optionalComment}</p>}
              <div className="mini-rating" style={{ display: 'flex', gap: 2, marginTop: 4 }}>
                {[1, 2, 3, 4, 5].map(s => {
                   const avg = (review.foodRating + review.environmentRating + review.beerDrinkRating + review.priceRating) / 4;
                   return <Star key={s} size={10} fill={avg >= s ? 'var(--accent-color)' : 'none'} color="var(--accent-color)" />;
                })}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="danger-zone">
        <button className="btn-logout" onClick={logout}>
          <LogOut size={20} />
          Cerrar sesión
        </button>
        <button className="btn-delete" onClick={() => setShowModal(true)}>
          Eliminar negocio definitivamente
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>¿Eliminar negocio?</h3>
            <p>Esta acción es irreversible y eliminará todos tus datos, estadísticas y reseñas de PintDex.</p>
            <div className="modal-actions">
              <button className="btn-confirm" onClick={handleDeleteBusiness}>Eliminar definitivamente</button>
              <button className="btn-cancel" onClick={() => setShowModal(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default MyBusiness;
