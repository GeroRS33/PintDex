import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import BottomNav from '../components/BottomNav';
import BottomSheet from '../components/BottomSheet';
import { Search, SlidersHorizontal, Star, Navigation } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import '../styles/MapHome.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const createCustomPin = (htmlContent) => {
  return L.divIcon({
    className: 'custom-pin',
    html: `<div class="pin-content">${htmlContent}</div>`,
    iconSize: [48, 48],
    iconAnchor: [24, 48]
  });
};

const MapHome = () => {
  const [businesses, setBusinesses] = useState([]);
  const [filteredBusinesses, setFilteredBusinesses] = useState([]);
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [activeFilter, setActiveFilter] = useState('Chela');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [openNowOnly, setOpenNowOnly] = useState(false);
  const [map, setMap] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const fixedUserLocation = [-34.9059, -56.1481]; // Ramon Masini 2934

  const handleGoToLocation = () => {
    if (map) {
      map.setView(fixedUserLocation, 16);
    }
  };

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        const res = await axios.get('https://pint-dex-back.vercel.app/api/businesses');
        // Map to ensure BottomSheet works without modifications
        const mappedData = res.data.map(b => {
          return {
            ...b,
            location: {
              coordinates: [b.coordinates?.lng || 0, b.coordinates?.lat || 0]
            },
            pricePinta: b.cheapestBeerPrice,
            pricePapas: b.friesPrice,
            hours: {
              open: b.openHours ? b.openHours.split(' - ')[0] : '18:00',
              close: b.openHours ? b.openHours.split(' - ')[1] : '02:00'
            },
            ratings: {
              ...b.ratings,
              overall: b.totalRating,
              ambient: b.ratings?.environment,
              drink: b.ratings?.beerDrink
            }
          };
        });
        setBusinesses(mappedData);
      } catch (err) {
        console.error('Error fetching businesses', err);
      }
    };
    fetchBusinesses();
  }, []);

  useEffect(() => {
    const bizId = searchParams.get('biz');
    if (bizId && businesses.length > 0) {
      const found = businesses.find(b => b._id === bizId);
      if (found) setSelectedBusiness(found);
    }
  }, [searchParams, businesses]);

  const handleSelectBusiness = (business) => {
    setSelectedBusiness(business);
    if (business) {
      setSearchParams({ biz: business._id });
    } else {
      setSearchParams({});
    }
  };

  const isBusinessOpen = (b) => {
    if (!b.openHours) return true;
    const now = new Date();
    const currentHour = now.getHours();
    const currentMin = now.getMinutes();
    const currentTime = currentHour * 60 + currentMin;

    const [start, end] = b.openHours.split(' - ');
    const [startH, startM] = start.split(':').map(Number);
    const [endH, endM] = end.split(':').map(Number);
    
    const startTime = startH * 60 + startM;
    let endTime = endH * 60 + endM;

    if (endTime < startTime) {
      if (currentTime >= startTime || currentTime <= endTime) return true;
    } else {
      if (currentTime >= startTime && currentTime <= endTime) return true;
    }
    return false;
  };

  useEffect(() => {
    let result = [...businesses];
    
    // 1. Apply category filters
    if (selectedCategories.length > 0) {
      result = result.filter(b => selectedCategories.includes(b.category));
    }

    // 2. Apply "Open Now" filter
    if (openNowOnly) {
      result = result.filter(b => isBusinessOpen(b));
    }

    // 3. Sort based on active quick-filter (Chela, Fritas, etc)
    result.sort((a, b) => {
      let valA, valB;
      if (activeFilter === 'Chela') {
        valA = a.cheapestBeerPrice; valB = b.cheapestBeerPrice;
      } else if (activeFilter === 'Fritas') {
        valA = a.friesPrice; valB = b.friesPrice;
      } else if (activeFilter === 'Rating') {
        valA = a.totalRating; valB = b.totalRating;
      } else if (activeFilter === 'Ambiente') {
        valA = a.ratings?.ambient; valB = b.ratings?.ambient;
      }
      
      if (!valA && !valB) return 0;
      if (!valA) return 1;
      if (!valB) return -1;
      
      if (activeFilter === 'Chela' || activeFilter === 'Fritas') {
        return valA - valB;
      } else {
        return valB - valA;
      }
    });
    
    setFilteredBusinesses(result);
  }, [businesses, activeFilter, selectedCategories, openNowOnly]);

  return (
    <div className="map-container">
      {/* Premium Header */}
      <div className="map-header-container">
        <div className="map-header">
          <button className="header-icon-btn" onClick={handleGoToLocation}>
            <div className="header-icon-custom location"></div>
          </button>
          
          <div className="header-logo">
            <img src="/assets/logos/Logo_Isotipo_PintDex.svg" alt="PintDex" className="isotipo" />
            <img src="/assets/logos/Logo_Text_PinDex.svg" alt="PintDex" className="text-logo" />
          </div>
          
          <button 
            className="header-icon-btn"
            onClick={() => setIsFilterModalOpen(true)}
          >
            <SlidersHorizontal size={22} color="#fff" />
          </button>
        </div>

        <div className="chips-container">
          <button className={`chip ${activeFilter === 'Chela' ? 'active' : ''}`} onClick={() => setActiveFilter('Chela')}>
            <img src="/assets/logos/icono_cerveza.svg" alt="" className="chip-icon" />
            Chela
          </button>
          <button className={`chip ${activeFilter === 'Fritas' ? 'active' : ''}`} onClick={() => setActiveFilter('Fritas')}>
            <img src="/assets/logos/icono_fritas.svg" alt="" className="chip-icon" />
            Fritas
          </button>
          <button className={`chip ${activeFilter === 'Ambiente' ? 'active' : ''}`} onClick={() => setActiveFilter('Ambiente')}>
            <img src="/assets/logos/icono_musica.svg" alt="" className="chip-icon" />
            Ambiente
          </button>
          <button className={`chip ${activeFilter === 'Rating' ? 'active' : ''}`} onClick={() => setActiveFilter('Rating')}>
            <Star size={18} className="chip-icon" />
            Rating
          </button>
        </div>
      </div>

      <MapContainer 
        center={[-34.9139, -56.1634]} 
        zoom={14} 
        style={{ height: '100vh', width: '100%', zIndex: 1 }}
        zoomControl={false}
        ref={setMap}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* User Location Marker */}
        <Marker 
          position={fixedUserLocation}
          icon={L.divIcon({
            className: 'user-location-pin',
            html: `<img src="/assets/logos/icono_abierto.svg" style="width: 20px; height: 20px; filter: brightness(0) invert(1);" />`,
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          })}
          zIndexOffset={1000}
        />
        
        {filteredBusinesses.map((business) => {
          let value = '—';
          let prefix = '';
          let iconHtmlPart = '';
          
          if (activeFilter === 'Chela') {
            value = business.cheapestBeerPrice ? business.cheapestBeerPrice : '—';
            prefix = value !== '—' ? '$' : '';
            iconHtmlPart = `<img src="/assets/logos/icono_cerveza.svg" style="width: 14px; height: 14px; margin-bottom: 2px;" />`;
          } else if (activeFilter === 'Fritas') {
            value = business.friesPrice ? business.friesPrice : '—';
            prefix = value !== '—' ? '$' : '';
            iconHtmlPart = `<img src="/assets/logos/icono_fritas.svg" style="width: 14px; height: 14px; margin-bottom: 2px;" />`;
          } else if (activeFilter === 'Rating') {
            value = business.totalRating ? business.totalRating : '—';
            prefix = '';
            iconHtmlPart = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#FFCC4D" stroke="#FFCC4D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 2px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
          } else if (activeFilter === 'Ambiente') {
            value = business.ratings?.ambient ? business.ratings?.ambient : '—';
            prefix = '';
            iconHtmlPart = `<img src="/assets/logos/icono_musica.svg" style="width: 14px; height: 14px; margin-bottom: 2px;" />`;
          }
          
          const iconHtml = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1;">
              ${iconHtmlPart}
              <span style="font-size: 13px;">${prefix}${value}</span>
            </div>
          `;
          
          return (
            <Marker 
              key={business._id}
              position={[business.location.coordinates[1], business.location.coordinates[0]]}
              icon={createCustomPin(iconHtml)}
              eventHandlers={{
                click: () => handleSelectBusiness(business),
              }}
            />
          );
        })}
      </MapContainer>

      {filteredBusinesses.length === 0 && (
        <div className="empty-map-overlay">
          <div className="empty-content">
            <Search size={48} color="var(--text-muted)" />
            <p>No hay locales para estos filtros</p>
            <button className="btn-clear-empty" onClick={() => {
              setSelectedCategories([]);
              setOpenNowOnly(false);
            }}>Limpiar filtros</button>
          </div>
        </div>
      )}

      {/* Filter Modal */}
      {isFilterModalOpen && (
        <div className="filter-modal-overlay" onClick={() => setIsFilterModalOpen(false)}>
          <div className="filter-modal-content" onClick={e => e.stopPropagation()}>
            <div className="filter-modal-header">
              <h3>Filtros</h3>
              <button className="close-filter-btn" onClick={() => setIsFilterModalOpen(false)}>Listo</button>
            </div>
            
            <div className="filter-section">
              <span className="section-title">Estado</span>
              <div className="filter-options">
                <button 
                  className={`filter-chip ${openNowOnly ? 'active' : ''}`}
                  onClick={() => setOpenNowOnly(!openNowOnly)}
                >
                  Abiertos ahora
                </button>
              </div>
            </div>

            <div className="filter-section">
              <span className="section-title">Categorías</span>
              <div className="filter-options">
                {['Bar', 'Restaurante', 'Cervecería'].map(cat => (
                  <button 
                    key={cat}
                    className={`filter-chip ${selectedCategories.includes(cat) ? 'active' : ''}`}
                    onClick={() => {
                      if (selectedCategories.includes(cat)) {
                        setSelectedCategories(selectedCategories.filter(c => c !== cat));
                      } else {
                        setSelectedCategories([...selectedCategories, cat]);
                      }
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-actions">
              <button className="btn-reset-filters" onClick={() => {
                setSelectedCategories([]);
                setOpenNowOnly(false);
              }}>Limpiar filtros</button>
              <button className="btn-apply-filters" onClick={() => setIsFilterModalOpen(false)}>
                Aplicar filtros
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedBusiness && (
        <BottomSheet 
          business={selectedBusiness} 
          onClose={() => handleSelectBusiness(null)} 
        />
      )}

      <BottomNav />
    </div>
  );
};

export default MapHome;
