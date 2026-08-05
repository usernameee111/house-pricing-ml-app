import React, { useState } from 'react';
import { PredictionRequest } from '../types/prediction';

const LOCATIONS = [
  "Whitefield",
  "Sarjapur Road",
  "Electronic City",
  "Kanakapura Road",
  "Thanisandra",
  "Yelahanka",
  "Other"
];

interface Props {
  onSubmit: (data: PredictionRequest) => void;
  isLoading: boolean;
}

export const PredictionForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<PredictionRequest>({
    location_grouped: LOCATIONS[0],
    carpet_area_sqft: 1000,
    floor_num: 1,
    bathroom: 2,
    balcony: 1,
    Furnishing: 'Semi-Furnished',
    Transaction: 'Resale',
    Ownership: 'Freehold',
    facing: 'East',
    car_parking: 1,
    society_grouped: 'Other',
  });

  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.carpet_area_sqft <= 0) {
      setError('Carpet area must be greater than 0');
      return;
    }
    setError('');
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px', margin: 'auto' }}>
      {error && <div style={{ color: 'red' }}>{error}</div>}

      <label>Location:</label>
      <select name="location_grouped" value={formData.location_grouped} onChange={handleChange}>
        {LOCATIONS.map((loc) => (
          <option key={loc} value={loc}>{loc}</option>
        ))}
      </select>

      <label>Carpet Area (sqft):</label>
      <input type="number" name="carpet_area_sqft" value={formData.carpet_area_sqft} onChange={handleChange} required min="1" />

      <label>Floor Number:</label>
      <input type="number" name="floor_num" value={formData.floor_num} onChange={handleChange} required />

      <label>Bathrooms:</label>
      <input type="number" name="bathroom" value={formData.bathroom} onChange={handleChange} required />

      <label>Balconies:</label>
      <input type="number" name="balcony" value={formData.balcony} onChange={handleChange} required />

      <label>Furnishing:</label>
      <select name="Furnishing" value={formData.Furnishing} onChange={handleChange}>
        <option value="Furnished">Furnished</option>
        <option value="Semi-Furnished">Semi-Furnished</option>
        <option value="Unfurnished">Unfurnished</option>
      </select>

      <label>Transaction:</label>
      <select name="Transaction" value={formData.Transaction} onChange={handleChange}>
        <option value="Resale">Resale</option>
        <option value="New Property">New Property</option>
      </select>

      <label>Ownership:</label>
      <select name="Ownership" value={formData.Ownership} onChange={handleChange}>
        <option value="Freehold">Freehold</option>
        <option value="Leasehold">Leasehold</option>
      </select>

      <label>Facing:</label>
      <select name="facing" value={formData.facing} onChange={handleChange}>
        <option value="East">East</option>
        <option value="West">West</option>
        <option value="North">North</option>
        <option value="South">South</option>
      </select>

      <button type="submit" disabled={isLoading} style={{ marginTop: '15px', padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        {isLoading ? 'Predicting...' : 'Predict Price'}
      </button>
    </form>
  );
};
