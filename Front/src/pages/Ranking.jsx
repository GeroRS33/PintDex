import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import BottomNav from '../components/BottomNav';
import BarCard from '../components/BarCard';
import { Trophy, Star, Music } from 'lucide-react';
import rankingRating from '../assets/images/ranking-header-rating.png';
import rankingChela from '../assets/images/ranking-header-chela.png';
import rankingAmbiente from '../assets/images/ranking-header-ambiente.png';
import '../styles/ListViews.css';

const Ranking = () => {
  const [businesses, setBusinesses] = useState([]);
  const [rankedBusinesses, setRankedBusinesses] = useState([]);
  const [activeTab, setActiveTab] = useState('chela');
  const navigate = useNavigate();

  const handleSelectBusiness = (id) => {
    navigate(`/?biz=${id}`);
  };

  useEffect(() => {
    const fetchRanking = async () => {
      try {
        const res = await axios.get('https://pint-dex-back.vercel.app/api/businesses');
        // Map to ensure BarCard works without modifications
        const mappedData = res.data.map(b => {
          return {
            ...b,
            pricePinta: b.cheapestBeerPrice,
            ratings: {
              ...b.ratings,
              overall: b.totalRating,
              ambient: b.ratings?.environment
            }
          };
        });
        setBusinesses(mappedData);
      } catch (err) {
        console.error('Error fetching ranking', err);
      }
    };
    fetchRanking();
  }, []);

  useEffect(() => {
    let result = [...businesses];
    
    if (activeTab === 'chela') {
      result = result.filter(b => b.cheapestBeerPrice).sort((a, b) => a.cheapestBeerPrice - b.cheapestBeerPrice);
    } else if (activeTab === 'rating') {
      result = result.filter(b => b.totalRating).sort((a, b) => b.totalRating - a.totalRating);
    } else if (activeTab === 'ambiente') {
      result = result.filter(b => b.ratings?.ambient).sort((a, b) => b.ratings.ambient - a.ratings.ambient);
    }
    
    setRankedBusinesses(result);
  }, [businesses, activeTab]);

  return (
    <div className="list-view-container">
      <div className="list-header" style={{ display: 'flex', justifyContent: 'center', padding: '0 0 16px 0' }}>
        <img 
          src={
            activeTab === 'chela' ? rankingChela :
            activeTab === 'ambiente' ? rankingAmbiente :
            rankingRating
          } 
          alt="Ranking" 
          style={{ width: '100%', height: 'auto', objectFit: 'contain' }} 
        />
      </div>
      
      <div className="chips-container-static">
        <button 
          className={`chip chela ${activeTab === 'chela' ? 'active' : ''}`} 
          onClick={() => setActiveTab('chela')}
        >
          <img src="/assets/logos/icono_cerveza.svg" alt="" className="chip-icon" />
          Chela más barata
        </button>
        <button 
          className={`chip ${activeTab === 'rating' ? 'active' : ''}`} 
          onClick={() => setActiveTab('rating')}
        >
          <Star size={18} className="chip-icon" />
          Mejor Rating
        </button>
        <button 
          className={`chip ambiente ${activeTab === 'ambiente' ? 'active' : ''}`} 
          onClick={() => setActiveTab('ambiente')}
        >
          <img src="/assets/logos/icono_musica.svg" alt="" className="chip-icon" />
          Mejor Ambiente
        </button>
      </div>

      <div className="list-content">
        {rankedBusinesses.slice(0, 5).map((business, index) => (
          <div className="ranked-item" key={business._id}>
            <div className="rank-badge">#{index + 1}</div>
            <BarCard business={business} onCardClick={() => handleSelectBusiness(business._id)} />
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
};

export default Ranking;
