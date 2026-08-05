import React, { useEffect, useState } from 'react';
import { PredictionRequest } from '../types/prediction';
import { fetchLocations } from '../api/locationsClient';

interface Props {
  onSubmit: (data: PredictionRequest) => void;
  isLoading: boolean;
}

export const PredictionForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [locations, setLocations] = useState<string[]>([]);
  const [locationsLoading, setLocationsLoading] = useState(true);
  const [locationsError, setLocationsError] = useState('');

  const [formData, setFormData] = useState<PredictionRequest>({
    location_grouped: '',
    carpet_area_sqft: 1000,
    floor_num: 1,
    bathroom: 2,
    balcony: 1,
    Furnishing: 'Semi-Furnished',
    Transaction: 'Resale',
    Ownership: 'Freehold',
    facing: 'East',
    car_parking: 1,
    society_grouped: 'other',
  });

  const [error, setError] = useState<string>('');

  useEffect(() => {
    let isMounted = true;
    fetchLocations()
      .then((locs) => {
        if (!isMounted) return;
        setLocations(locs);
        setFormData((prev) => ({ ...prev, location_grouped: locs[0] ?? '' }));
      })
      .catch(() => {
        if (isMounted) setLocationsError('API Error: Could not connect to the backend.');
      })
      .finally(() => {
        if (isMounted) setLocationsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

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
    if (!formData.location_grouped) {
      setError('Please select a location');
      return;
    }
    setError('');
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px', margin: 'auto' }}>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {locationsError && <div style={{ color: 'red' }}>{locationsError}</div>}

      <label>Location:</label>
      <select
        name="location_grouped"
        value={formData.location_grouped}
        onChange={handleChange}
        disabled={locationsLoading || !!locationsError}
      >
        {locationsLoading && <option>Loading locations...</option>}
        {!locationsLoading && locations.map((loc) => (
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

      <label>Car Parking:</label>
      <input type="number" name="car_parking" value={formData.car_parking} onChange={handleChange} required min="0" />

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

      <button type="submit" disabled={isLoading || locationsLoading} style={{ marginTop: '15px', padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        {isLoading ? 'Predicting...' : 'Predict Price'}
      </button>
    </form>
  );
};
