import React from 'react';
import './Skeleton.css';

function Skeleton({ width, height = 16, rounded = false, className = '' }) {
  return (
    <div
      className={`skeleton ${rounded ? 'skeleton-rounded' : ''} ${className}`}
      style={{ width, height }}
    />
  );
}

export default Skeleton;
