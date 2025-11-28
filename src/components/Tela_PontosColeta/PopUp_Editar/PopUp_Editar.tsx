import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import './PopUp_Editar.css';
import api, { PontoColeta } from '../../../services/api';
import LoadingPopup from '../../LoadingPopup/LoadingPopup';

interface Props {
  onClose: () => void;
  data: DataProps;
}

type DataProps = {
  id?: number | string;
  nome?: string;
  //image?: string;
  contato?: string;
  endereco?: string;
  observacao?: string;
  _id?: string | number;
};


export const PopUpEditar: React.FC<Props> = ({
  onClose,
  data
}) => {
  const [form, setForm] = useState<DataProps>({
    _id: data?._id,
    nome: data?.nome ?? '',
    contato: data?.contato ?? '',
    endereco: data?.endereco ?? '',
    observacao: data?.observacao ?? '',
  });

  const [isSaving, setIsSaving] = useState(false);

  function handleChange<K extends keyof DataProps>(key: K, value: DataProps[K]) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form._id) {
      alert('ID do ponto ausente. Não é possível salvar.');
      return;
    }

    setIsSaving(true);
    try {
      // chama a API para atualizar
      await api.updatePonto(form._id, {
        nome: form.nome ?? '',
        contato: form.contato,
        endereco: form.endereco ?? '',
        observacao: form.observacao,
      } as Partial<PontoColeta>);

      alert('Ponto de coleta atualizado com sucesso.');
      onClose();
    } catch (err: unknown) {
      console.error('Erro ao atualizar ponto:', err);
      alert('Falha ao salvar. Veja o console para detalhes.');
    } finally {
      setIsSaving(false);
    }
  };

  return ReactDOM.createPortal(
    <>
      <div className="popup-overlay">
        <div className="popup-container">
          <div className="popup-header">
            <div>
              <div className="popup-title">{form.nome || 'Ponto de Coleta'}</div>
              <div className="popup-subtitle">Editar Ponto de Coleta</div>
            </div>
            <button className="popup-close" onClick={onClose}>×</button>
          </div>

          <form className="popup-form" onSubmit={handleSubmit}>
            <div className="popup-field">
              {/* imagem opcional
              <div className="image-upload">
                <input type="text" className="file-input-field" value={fileName || "Selecione a imagem do Ponto de Coleta..."} readOnly/>
                <button type="button" className="novo-arquivo" onClick={handleButtonClick}>Novo Arquivo</button>
              </div>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: "none" }}/>
              */}
            </div>

            <div className="popup-row">
              <div className="popup-field">
                <label>Ponto de Coleta</label>
                <input
                  type="text"
                  value={form.nome}
                  onChange={(e) => handleChange('nome', e.target.value)}
                />
              </div>
              <div className="popup-field">
                <label>Contato</label>
                <input
                  type="text"
                  value={form.contato}
                  onChange={(e) => handleChange('contato', e.target.value)}
                />
              </div>
            </div>


            <div className="popup-field">
              <label>Endereço</label>
              <input
                type="text"
                value={form.endereco}
                onChange={(e) => handleChange('endereco', e.target.value)}
              />
            </div>

            <div className="popup-field">
              <label>Observações</label>
              <textarea
                value={form.observacao}
                onChange={(e) => handleChange('observacao', e.target.value)}
              />
            </div>

            <div className="popup-actions">
              <button type="button" className="popup-cancel" onClick={onClose} disabled={isSaving}>
                Cancelar
              </button>
              <button type="submit" className="popup-save" disabled={isSaving}>
                {isSaving ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </form>
        </div>
      </div>
      <LoadingPopup isOpen={isSaving} mensagem="Salvando alterações..." />
    </>,
    document.body
  );
};

export default PopUpEditar;
