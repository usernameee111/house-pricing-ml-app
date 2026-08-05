import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PredictionForm } from '../components/PredictionForm';
import { predictPrice } from '../api/predictionClient';
import { PredictionRequest } from '../types/prediction';

const animationStyles = `
  @keyframes slideInUp {
    from { opacity: 0; transform: translateY(25px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  .home-card {
    animation: slideInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
  }
  
  .home-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    background: linear-gradient(135deg, #2563eb, #7c3aed, #db2777);
  }

  .home-card:hover {
    box-shadow: 0 20px 40px rgba(37, 99, 235, 0.12) !important;
  }

  .gradient-text {
    background: linear-gradient(135deg, #1e293b, #3b82f6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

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
      setApiError(err.message || 'Something went wrong while connecting to the server.');
    } finally {
      setIsLoading(false);
    }
  };

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'radial-gradient(circle at top right, #e0f2fe, #f8fafc)', 
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '40px 20px',
    animation: 'fadeIn 0.8s ease-in'
  };

  const cardStyle: React.CSSProperties = {
    background: '#ffffff',
    padding: '45px 40px',
    borderRadius: '24px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
    width: '100%',
    maxWidth: '680px',
    transition: 'all 0.4s ease',
  };

  const headerContainerStyle: React.CSSProperties = {
    textAlign: 'center',
    marginBottom: '35px'
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '34px',
    fontWeight: '800',
    margin: '0 0 12px 0',
    letterSpacing: '-0.5px'
  };

  const subtitleStyle: React.CSSProperties = {
    color: '#64748b',
    fontSize: '15px',
    margin: '0',
    lineHeight: '1.5'
  };

  const errorBoxStyle: React.CSSProperties = {
    color: '#b91c1c',
    background: '#fef2f2',
    padding: '14px 18px',
    borderRadius: '12px',
    fontSize: '15px',
    marginBottom: '25px',
    borderLeft: '5px solid #ef4444',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.08)'
  };

  return (
    <div style={containerStyle}>
      <style>{animationStyles}</style>

      <div style={cardStyle} className="home-card">
        <div style={headerContainerStyle}>
          <h1 style={titleStyle} className="gradient-text">Find Your Dream Home Price</h1>
          <p style={subtitleStyle}>🏠 Enter the property specifications below to calculate an instant AI-powered valuation.</p>
        </div>

        {apiError && (
          <div style={errorBoxStyle}>
            <strong>⚠️ Error:</strong> {apiError}
          </div>
        )}

        <PredictionForm onSubmit={handleFormSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
};