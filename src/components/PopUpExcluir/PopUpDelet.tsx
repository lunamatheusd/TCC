
import React from 'react';
import './PopUpDelet.css';

interface PopUpDeletProps {
  isOpen?: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title?: string;
  message?: string;
}

export const PopUpDelet: React.FC<PopUpDeletProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirmação',
  message = 'Deseja mesmo excluir essas informações?'
}) => {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-principal">
        <div className="popup-header">
          <div className="popup-title">{title}</div>
          <button className="popup-close" onClick={onClose}>×</button>
        </div>
        
        <div className="popup-content">
          <div className="popup-message">{message}</div>
        </div>

        <div className="popup-actions">
          <button
            className="popup-button popup-button-confirm"
            onClick={onConfirm}
          >
            Sim
          </button>
          <button
            className="popup-button popup-button-cancel"
            onClick={onClose}
          >
            Não
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopUpDelet;
