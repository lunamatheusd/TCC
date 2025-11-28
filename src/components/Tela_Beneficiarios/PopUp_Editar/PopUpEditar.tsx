import React, { useRef, useState } from "react";
import ReactDOM from "react-dom";
import api, { Beneficiario } from '../../../services/api';
import LoadingPopup from '../../LoadingPopup/LoadingPopup';
import "./PopUpEditar.css";

type BeneData = {
  id?: string | number;
  _id?: string | number;
  nome: string;
  data_nascimento: string;
  cpf: string;
  telefone: string;
  email: string;
  cep: string;
  numero_residencia: string;
  foto_cabelo?: string; // URL or filename
};

type Props = {
  onClose: () => void;
  data?: BeneData;
  onSave?: (updated: BeneData, fotoFile?: File | null) => void;
};

export const PopUpEditar: React.FC<Props> = ({ onClose, data, onSave }) => {
  const [form, setForm] = useState<BeneData>({
    id: data?.id ?? data?._id,
    _id: data?._id ?? data?.id,
    nome: data?.nome ?? "",
    data_nascimento: data?.data_nascimento ?? "",
    cpf: data?.cpf ?? "",
    telefone: data?.telefone ?? "",
    email: data?.email ?? "",
    cep: data?.cep ?? "",
    numero_residencia: data?.numero_residencia ?? "",
    foto_cabelo: data?.foto_cabelo ?? "",
  });

  const [imagem, setImagem] = useState<string>(form.foto_cabelo ?? "");
  const [fotoFile, setFotoFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState<string | undefined>(undefined);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setFotoFile(file);
    if (file) setImagem(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = (form.id ?? form._id) as string | number | undefined;
    if (!id) {
      alert('ID do beneficiário ausente. Não é possível atualizar.');
      return onClose();
    }

    // perform save: if onSave provided, prefer it; otherwise call API directly
    if (onSave) {
      onSave(form, fotoFile);
      return onClose();
    }

    // otherwise call API here
    (async () => {
      try {
        setLoading(true);
        setLoadingMessage('Salvando beneficiário...');

        if (fotoFile) {
          // try to send multipart/form-data via PUT to update endpoint
          const formData = new FormData();
          formData.append('foto_cabelo', fotoFile);
          // append textual fields
          formData.append('nome', form.nome ?? '');
          formData.append('data_nascimento', form.data_nascimento ?? '');
          formData.append('cpf', form.cpf ?? '');
          formData.append('telefone', form.telefone ?? '');
          formData.append('email', form.email ?? '');
          formData.append('cep', form.cep ?? '');
          formData.append('numero_residencia', form.numero_residencia ?? '');

          const base = 'http://127.0.0.1:8000';
          const res = await fetch(`${base}/beneficiario/${id}`, {
            method: 'PUT',
            body: formData,
          });
          if (!res.ok) {
            const text = await res.text();
            alert(`Erro ao atualizar (status ${res.status}): ${text}`);
            return;
          }
        } else {
          // no file: call JSON update
          const changesObj: Record<string, unknown> = {
            nome: form.nome,
            data_nascimento: form.data_nascimento,
            cpf: form.cpf,
            telefone: form.telefone,
            email: form.email,
            cep: form.cep,
            numero_residencia: form.numero_residencia,
          };
          await api.updateBeneficiario(id, changesObj as unknown as Partial<Beneficiario>);
        }

        setLoading(false);
        alert('Beneficiário atualizado com sucesso.');
        onClose();
      } catch (err: unknown) {
        setLoading(false);
        // safe extraction of axios-like error
        let status: number | string = 'Desconhecido';
        let message = 'Erro desconhecido';
        if (typeof err === 'object' && err !== null) {
          const maybe = err as { response?: { status?: number; data?: unknown; statusText?: string }; message?: string };
          if (maybe.response) {
            status = maybe.response.status ?? status;
            // try to stringify response.data when possible
            const d = maybe.response.data;
            message = (typeof d === 'string') ? d : (d ? JSON.stringify(d) : maybe.response.statusText) ?? message;
          } else if (maybe.message) {
            message = maybe.message;
          }
        } else if (typeof err === 'string') {
          message = err;
        }
        alert(`Erro ao atualizar (status ${status}): ${message}`);
      }
    })();
  };


  function handleChange<K extends keyof BeneData>(key: K, value: BeneData[K]) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  return ReactDOM.createPortal(
    <div className="popup-overlay">
      <LoadingPopup isOpen={loading} mensagem={loadingMessage} permitirFechar={false} />
      <form className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-bene-edit-title" onSubmit={handleSubmit}>
        <div className="popup-header">
          <div className="header-left">
            <div>
              <h2 id="popup-bene-edit-title" className="popup-title">{form.nome || "Nome do Beneficiário"}</h2>
            </div>
          </div>

          <button type="button" className="popup-close" onClick={onClose}>×</button>
        </div>

        <div className="popup-body edit-body">
          <div className="popup-field">
            <div className="image-upload">
              <div className="file-input-container">
                <input
                  type="text"
                  className="file-input-field"
                  value={imagem || "Selecione uma foto do cabelo"}
                  readOnly
                />
                <button
                  type="button"
                  className="novo-arquivo"
                  onClick={handleButtonClick}
                >
                  Selecionar Arquivo
                </button>
              </div>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: "none" }}
                accept="image/*"
              />
            </div>
          </div>

          <div className="form-col">
            <div className="form-row">
              <label>Nome Completo</label>
              <input value={form.nome ?? ""} onChange={(e) => handleChange("nome", e.target.value)} />
            </div>

            <div className="form-row">
              <label>CPF</label>
              <input value={form.cpf ?? ""} onChange={(e) => handleChange("cpf", e.target.value)} />
            </div>

            <div className="form-row">
              <label>E-mail</label>
              <input value={form.email ?? ""} onChange={(e) => handleChange("email", e.target.value)} />
            </div>

            <div className="form-row">
              <label>CEP</label>
              <input value={form.cep ?? ""} onChange={(e) => handleChange("cep", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Numero</label>
              <input value={form.numero_residencia ?? ""} onChange={(e) => handleChange("numero_residencia", e.target.value)} />
            </div>
          </div>

          <div className="form-col">
            <div className="form-row">
              <label>Data de Nascimento</label>
              <input type="date" value={form.data_nascimento ?? ""} onChange={(e) => handleChange("data_nascimento", e.target.value)} />
            </div>

            <div className="form-row">
              <label>Telefone</label>
              <input value={form.telefone ?? ""} onChange={(e) => handleChange("telefone", e.target.value)} />
            </div>

          </div>

          {/* Observações removido */}
        </div>

        <div className="popup-footer">
          <button type="button" className="btn-cancel" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn-save">Salvar Alterações</button>
        </div>
      </form>
    </div>,
    document.body
  );
};
