import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';


const animationStyles = `
  @keyframes slideInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulsePrice {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  .result-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0,0,0,0.15) !important;
  }

  .back-btn:hover {
    background: linear-gradient(135deg, #1d4ed8, #6d28d9) !important; /* darker blue/purple on hover */
    transform: scale(1.05);
  }
`;

export const ResultPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const rawPrice = location.state?.price;

  // 2. فانكشن تنسيق السعر الهندي المظبوطة (Logic Fix)
  // Requirement: Format price nicely (e.g., 42.5 Lac)
  const formatIndianPrice = (price: number | undefined): string => {
    if (price === undefined || isNaN(price)) return "₹ N/A";

    // تحويل السعر لرقم في حال جاي كـ string
    const numPrice = Number(price);

    if (numPrice >= 10000000) { // 1 Crore = 10,000,000
      return `₹ ${(numPrice / 10000000).toFixed(2)} Cr`;
    } else if (numPrice >= 100000) { // 1 Lakh = 100,000
      return `₹ ${(numPrice / 100000).toFixed(2)} Lac`;
    } else {
      // للأسعار الأقل من لاك (نادرة في البيوت بس للاحتياط)
      return `₹ ${Math.round(numPrice).toLocaleString('en-IN')}`;
    }
  };

  // 3. كود التنسيق الجديد (UX/UI Improvement)
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', // soft blue gradient background
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '20px',
    animation: 'fadeIn 0.8s ease-in'
  };

  const cardStyle: React.CSSProperties = {
    background: '#ffffff',
    padding: '50px 40px',
    borderRadius: '20px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
    textAlign: 'center',
    width: '100%',
    maxWidth: '500px',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    animation: 'slideInUp 0.6s ease-out'
  };

  const titleStyle: React.CSSProperties = {
    color: '#64748b', // Slate gray
    fontSize: '18px',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    fontWeight: '600',
    marginBottom: '15px',
    marginTop: '0'
  };

  const priceStyle: React.CSSProperties = {
    color: '#10b981', 
    fontSize: '56px', 
    fontWeight: '800',
    margin: '20px 0',
    display: 'block',
    animation: 'pulsePrice 2s infinite ease-in-out',
    textShadow: '0 2px 4px rgba(16, 185, 129, 0.1)'
  };

  const errorTextStyle: React.CSSProperties = {
    color: '#ef4444',
    background: '#fee2e2',
    padding: '15px',
    borderRadius: '10px',
    fontSize: '16px',
    margin: '30px 0'
  };

  const buttonStyle: React.CSSProperties = {
    marginTop: '40px',
    padding: '14px 28px',
    fontSize: '16px',
    fontWeight: '600',
    color: '#ffffff',
    background: 'linear-gradient(135deg, #2563eb, #7c3aed)', 
    border: 'none',
    borderRadius: '30px',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
    transition: 'all 0.3s ease',
    textDecoration: 'none',
    display: 'inline-block'
  };

  return (
    <div style={containerStyle}>
      {/* حقن الـ Animations في الصفحة */}
      <style>{animationStyles}</style>

      <div style={cardStyle} className="result-card">
        <h2 style={titleStyle}>Predicted House Price</h2>
        
        {rawPrice !== undefined ? (
          <h1 style={priceStyle}>
            {formatIndianPrice(rawPrice)}
          </h1>
        ) : (
          <div style={errorTextStyle}>
            ⚠️ No result found. Please submit the form first.
          </div>
        )}

        <button 
          onClick={() => navigate('/')} 
          style={buttonStyle}
          className="back-btn"
        >
          ← Back to Prediction Form
        </button>
      </div>
    </div>
  );
};