import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Check, ChevronLeft } from 'lucide-react';
import '../styles/OwnerOnboarding.css';

const OwnerOnboarding = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: '',
    address: '',
    category: 'Bar',
    beerPrice: '',
    friesPrice: '',
    openingHours: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="onboarding-content">
            <h1>Datos del negocio</h1>
            <p>Cuéntanos lo básico para empezar a mostrar tu local en PintDex.</p>
            <div className="onboarding-form">
              <input 
                type="text" 
                name="businessName"
                className="input-field" 
                placeholder="Nombre del negocio" 
                value={formData.businessName}
                onChange={handleChange}
              />
              <input 
                type="text" 
                name="address"
                className="input-field" 
                placeholder="Dirección" 
                value={formData.address}
                onChange={handleChange}
              />
              <select 
                name="category"
                className="input-field" 
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Bar">Bar</option>
                <option value="Restaurante">Restaurante</option>
                <option value="Pub">Pub</option>
                <option value="Cervecería">Cervecería</option>
              </select>
            </div>
            <div className="onboarding-footer">
              <button className="btn-next" onClick={nextStep}>Siguiente</button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="onboarding-content">
            <h1>Fotos del local</h1>
            <p>Sube fotos de tu local y de tu menú para atraer a más clientes.</p>
            <div className="onboarding-form">
              <div className="upload-box">
                <Camera size={32} />
                <span>Subir fotos del local</span>
              </div>
              <div className="upload-box">
                <Camera size={32} />
                <span>Subir fotos del menú</span>
              </div>
            </div>
            <div className="onboarding-footer">
              <button className="btn-secondary" onClick={prevStep}>Atrás</button>
              <button className="btn-next" onClick={nextStep}>Siguiente</button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="onboarding-content">
            <h1>Horarios y precios</h1>
            <p>La información más importante para los usuarios de PintDex.</p>
            <div className="onboarding-form">
              <input 
                type="text" 
                name="openingHours"
                className="input-field" 
                placeholder="Horarios (Ej: Mar-Dom 19:00 - 02:00)" 
                value={formData.openingHours}
                onChange={handleChange}
              />
              <input 
                type="number" 
                name="beerPrice"
                className="input-field" 
                placeholder="Precio pinta más barata ($)" 
                value={formData.beerPrice}
                onChange={handleChange}
              />
              <input 
                type="number" 
                name="friesPrice"
                className="input-field" 
                placeholder="Precio porción de papas ($)" 
                value={formData.friesPrice}
                onChange={handleChange}
              />
            </div>
            <div className="onboarding-footer">
              <button className="btn-secondary" onClick={prevStep}>Atrás</button>
              <button className="btn-next" onClick={nextStep}>Finalizar</button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="success-state">
            <div className="success-icon">
              <Check size={48} />
            </div>
            <h1>¡Todo listo!</h1>
            <p>Tu negocio está siendo procesado. Pronto aparecerá en el mapa de PintDex.</p>
            <button className="btn-primary" onClick={() => navigate('/my-business')}>
              Ir a Mi Negocio
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="onboarding-container">
      {step < 4 && (
        <div className="onboarding-progress">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>1</div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>2</div>
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>3</div>
        </div>
      )}
      {renderStep()}
    </div>
  );
};

export default OwnerOnboarding;
