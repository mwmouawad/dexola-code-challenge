import React, { useEffect, useRef } from 'react';
import './Dialog.css';

function Dialog({ open, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog ref={ref} className="dialog" onClose={onClose}>
      <div className="dialog-content">
        {children}
      </div>
    </dialog>
  );
}

function DialogHeader({ children, className = '', ...props }) {
  return <div className={`dialog-header ${className}`} {...props}>{children}</div>;
}

function DialogTitle({ children, className = '', ...props }) {
  return <h2 className={`dialog-title ${className}`} {...props}>{children}</h2>;
}

function DialogFooter({ children, className = '', ...props }) {
  return <div className={`dialog-footer ${className}`} {...props}>{children}</div>;
}

export { Dialog, DialogHeader, DialogTitle, DialogFooter };
