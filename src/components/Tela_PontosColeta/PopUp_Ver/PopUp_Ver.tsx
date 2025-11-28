import React, { useRef, useState } from "react";
import ReactDOM from "react-dom";
import "./PopUp_Ver.css";

type DataProps = {
  nome?: string;
  //image?: string;
  contato?: string;
  endereco?: string;
  observacao?: string;
  _id?: string | number;
};

type Props = {
  onClose: () => void;
  data: DataProps;
};

export const PopUpVer: React.FC<Props> = ({ onClose, data }) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const [form] = useState<DataProps>(
    data
  );

  function onOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose();
  }

  return ReactDOM.createPortal(
    <div className="popup-overlay" ref={overlayRef} onMouseDown={onOverlayClick}>
      <div className="popup" role="dialog" aria-modal="true">

        <div className="popup-header">
          <h2 className="popup-nome">Detalhes do Ponto de Coleta</h2>

          <div className="popup-actions">
            <button className="close-btn" aria-label="Fechar" onClick={onClose}>
              ×
            </button>
          </div>
        </div>

        {/* BODY */}
        <div className="popup-body">

          {/* ---- IMAGEM NO TOPO ---- */}
          <div className="popup-image-wrapper">
            {/*form.image ? (
              <img src={form.image} alt={`${form.nome} imagem`} />
            ) : */(
              <div className="placeholder">Sem imagem</div>
            )}
          </div>

          {/* ---- DETALHES ---- */}
          <div className="popup-details">

            <div className="detail-row fullwidth">
              <label>Nome do Estabelecimento</label>
              <div className="value">{form.nome ?? "-"}</div>
            </div>

            <div className="two-columns">
              <div className="detail-row">
                <label>Contato</label>
                <div className="value">{form.contato ?? "-"}</div>
              </div>
            </div>

            <div className="detail-row fullwidth">
              <label>Endereço</label>
              <div className="value">{form.endereco ?? "-"}</div>
            </div>

            <div className="detail-row fullwidth">
              <label>Observações</label>
              <div className="value">{form.observacao ?? "-"}</div>
            </div>

          </div>
        </div>

        {/* FOOTER */}
        <div className="popup-footer">
          <button className="btn-secondary" onClick={onClose}>
            Fechar
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default PopUpVer;
