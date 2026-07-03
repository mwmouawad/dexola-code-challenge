import React from 'react';
import './Table.css';

function Table({ children, className = '', ...props }) {
  return (
    <div className="table-wrapper">
      <table className={`table ${className}`} {...props}>{children}</table>
    </div>
  );
}

function TableHeader({ children, ...props }) {
  return <thead {...props}>{children}</thead>;
}

function TableBody({ children, ...props }) {
  return <tbody {...props}>{children}</tbody>;
}

function TableRow({ children, className = '', ...props }) {
  return <tr className={`table-row ${className}`} {...props}>{children}</tr>;
}

function TableHead({ children, className = '', ...props }) {
  return <th className={`table-head ${className}`} {...props}>{children}</th>;
}

function TableCell({ children, className = '', ...props }) {
  return <td className={`table-cell ${className}`} {...props}>{children}</td>;
}

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };
