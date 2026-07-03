import React from 'react';
import './Button.css';

function Button({ children, variant = 'default', size = 'default', disabled, className = '', ...props }) {
  const classes = `btn btn-${variant} btn-${size} ${className}`.trim();
  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}

export default Button;
