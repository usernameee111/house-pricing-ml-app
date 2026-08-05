import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PredictionForm } from '../components/PredictionForm';
import { predictPrice } from '../api/predictionClient';
import { PredictionRequest } from '../types/prediction';

export const HomePage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const navigate = useNavigate();

  const handleFormSubmit = async (data: PredictionRequest) => {
    setIsLoading(true);
    setApiError('');
    try {
      const res = await predictPrice(data);
      navigate('/result', { state: { price: res.predicted_price } });
    } catch (err: any) {
      setApiError(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>House Price Prediction</h1>
      {apiError && <p style={{ color: 'red' }}>{apiError}</p>}
      <PredictionForm onSubmit={handleFormSubmit} isLoading={isLoading} />
    </div>
  );
};
