import React from 'react';
import './LoadingPopup.css';

interface Props {
  isOpen: boolean;
  mensagem?: string; // mensagem a exibir
  permitirFechar?: boolean; // se true, mostra botão de fechar
  onClose?: () => void;
}

export const LoadingPopup: React.FC<Props> = ({ isOpen, mensagem = 'Aguarde, processando...', permitirFechar = false, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="loading-overlay">
      <div className="loading-container">
        <div className="spinner" aria-hidden="true" />
        <div className="loading-message">{mensagem}</div>
        {permitirFechar && (
          <button className="loading-close" onClick={onClose}>Fechar</button>
        )}
      </div>
    </div>
  );
};

export default LoadingPopup;
