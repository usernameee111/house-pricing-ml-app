import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>404 - Page Not Found</h1>
    <Link to="/">Go to Home</Link>
  </div>
);
