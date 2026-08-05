import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const ResultPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const price = location.state?.price;

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Prediction Result</h2>
      {price !== undefined ? (
        <h3 style={{ color: 'green', fontSize: '28px' }}>
          ₹ {Number(price).toLocaleString('en-IN', { maximumFractionDigits: 2 })} Lac
        </h3>
      ) : (
        <p>No result found. Please submit the form first.</p>
      )}
      <button onClick={() => navigate('/')} style={{ marginTop: '20px', padding: '10px 20px' }}>
        Back to Home
      </button>
    </div>
  );
};
