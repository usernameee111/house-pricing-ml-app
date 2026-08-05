import React, { useState } from 'react';
import { PredictionRequest } from '../types/prediction';
import locationsData from '../locations.json';

interface PredictionFormProps {
  onSubmit: (data: PredictionRequest) => void;
  isLoading: boolean;
}

const formStyles = `
  .form-container { width: 100%; }
  
  .form-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
    margin-bottom: 25px;
    text-align: left;
  }
  
  @media (max-width: 600px) {
    .form-grid { grid-template-columns: 1fr; }
  }

  .input-group { display: flex; flex-direction: column; }
  .full-width { grid-column: 1 / -1; }

  .input-label {
    font-size: 14px;
    font-weight: 600;
    color: #475569;
    margin-bottom: 8px;
  }

  .modern-input {
    width: 100%;
    padding: 12px 16px;
    font-size: 15px;
    font-family: inherit;
    border: 1.5px solid #e2e8f0;
    border-radius: 10px;
    background-color: #f8fafc;
    color: #0f172a;
    transition: all 0.3s ease;
    box-sizing: border-box;
  }

  .modern-input:focus {
    outline: none;
    border-color: #3b82f6;
    background-color: #ffffff;
    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
  }

  .modern-input:hover:not(:focus) {
    border-color: #cbd5e1;
  }

  select.modern-input {
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 12px center;
    background-size: 16px;
    padding-right: 40px;
  }

  .submit-btn {
    width: 100%;
    padding: 16px;
    font-size: 18px;
    font-weight: 700;
    color: #ffffff;
    background: linear-gradient(135deg, #2563eb, #7c3aed);
    border: none;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
    margin-top: 10px;
  }

  .submit-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(37, 99, 235, 0.35);
  }

  .submit-btn:disabled {
    background: #94a3b8;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

export const PredictionForm: React.FC<PredictionFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    location_grouped: locationsData[0] || '',
    society_grouped: 'Other', 
    carpet_area_sqft: '',
    floor_num: '',
    bathroom: '',
    balcony: '',
    car_parking: '',
    Furnishing: 'Semi-Furnished',
    Transaction: 'Resale',
    Ownership: 'Freehold',
    facing: 'East'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const requestData: PredictionRequest = {
      ...formData,
      carpet_area_sqft: Number(formData.carpet_area_sqft),
      floor_num: Number(formData.floor_num),
      bathroom: Number(formData.bathroom),
      balcony: Number(formData.balcony),
      car_parking: Number(formData.car_parking),
    };
    onSubmit(requestData);
  };

  return (
    <div className="form-container">
      <style>{formStyles}</style>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          
          <div className="input-group full-width">
            <label className="input-label">Location</label>
            <select name="location_grouped" value={formData.location_grouped} onChange={handleChange} className="modern-input" required>
              {locationsData.map((loc: string, index: number) => (
                <option key={index} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* إضافة خانة المجمع السكني (Society) */}
          <div className="input-group full-width">
            <label className="input-label">Society / Compound</label>
            <input type="text" name="society_grouped" value={formData.society_grouped} onChange={handleChange} className="modern-input" placeholder="e.g. Dream Homes" required />
          </div>

          <div className="input-group">
            <label className="input-label">Carpet Area (sqft)</label>
            <input type="number" name="carpet_area_sqft" value={formData.carpet_area_sqft} onChange={handleChange} className="modern-input" placeholder="e.g. 1000" min="1" required />
          </div>

          <div className="input-group">
            <label className="input-label">Floor Number</label>
            <input type="number" name="floor_num" value={formData.floor_num} onChange={handleChange} className="modern-input" placeholder="e.g. 2" required />
          </div>

          <div className="input-group">
            <label className="input-label">Bathrooms</label>
            <input type="number" name="bathroom" value={formData.bathroom} onChange={handleChange} className="modern-input" placeholder="e.g. 2" min="1" required />
          </div>

          <div className="input-group">
            <label className="input-label">Balconies</label>
            <input type="number" name="balcony" value={formData.balcony} onChange={handleChange} className="modern-input" placeholder="e.g. 1" min="0" required />
          </div>

          <div className="input-group">
            <label className="input-label">Car Parking</label>
            <input type="number" name="car_parking" value={formData.car_parking} onChange={handleChange} className="modern-input" placeholder="e.g. 1" min="0" required />
          </div>

          <div className="input-group">
            <label className="input-label">Furnishing</label>
            <select name="Furnishing" value={formData.Furnishing} onChange={handleChange} className="modern-input" required>
              <option value="Unfurnished">Unfurnished</option>
              <option value="Semi-Furnished">Semi-Furnished</option>
              <option value="Furnished">Furnished</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Transaction</label>
            <select name="Transaction" value={formData.Transaction} onChange={handleChange} className="modern-input" required>
              <option value="Resale">Resale</option>
              <option value="New Property">New Property</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Ownership</label>
            <select name="Ownership" value={formData.Ownership} onChange={handleChange} className="modern-input" required>
              <option value="Freehold">Freehold</option>
              <option value="Leasehold">Leasehold</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Facing</label>
            <select name="facing" value={formData.facing} onChange={handleChange} className="modern-input" required>
              <option value="East">East</option>
              <option value="North">North</option>
              <option value="West">West</option>
              <option value="South">South</option>
            </select>
          </div>

        </div>

        <button type="submit" disabled={isLoading} className="submit-btn">
          {isLoading ? 'Calculating Price...' : 'Predict Price'}
        </button>
      </form>
    </div>
  );
};