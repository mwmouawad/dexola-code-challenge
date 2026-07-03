import React from 'react';
import './Card.css';

function Card({ children, className = '', ...props }) {
  return <div className={`card ${className}`} {...props}>{children}</div>;
}

function CardHeader({ children, className = '', ...props }) {
  return <div className={`card-header ${className}`} {...props}>{children}</div>;
}

function CardTitle({ children, className = '', as: Tag = 'h3', ...props }) {
  return <Tag className={`card-title ${className}`} {...props}>{children}</Tag>;
}

function CardContent({ children, className = '', ...props }) {
  return <div className={`card-content ${className}`} {...props}>{children}</div>;
}

function CardFooter({ children, className = '', ...props }) {
  return <div className={`card-footer ${className}`} {...props}>{children}</div>;
}

export { Card, CardHeader, CardTitle, CardContent, CardFooter };
