import React from 'react';
import './Select.css';

function Select({ children, className = '', ...props }) {
  return (
    <select className={`select ${className}`} {...props}>
      {children}
    </select>
  );
}

export default Select;
