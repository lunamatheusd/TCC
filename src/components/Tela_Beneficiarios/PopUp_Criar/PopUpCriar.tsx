import React, { useRef, useState } from 'react';
import './PopUpCriar.css';
import { useForm, Controller } from 'react-hook-form';
import LoadingPopup from '../../LoadingPopup/LoadingPopup';
import api from '../../../services/api';

interface Props {
  onClose: () => void
}

type FormValues = {
  imagem: FileList | null;
  nome: string;
  data_nascimento: string;
  cpf: string;
  telefone: string;
  email: string;
  cep: string;
  numero_residencia: string;
}

export const PopUpCriar: React.FC<Props> = ({ onClose }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { register, handleSubmit, control, reset } = useForm<FormValues>({
    defaultValues: {
      imagem: null,
      nome: '',
      data_nascimento: '',
      cpf: '',
      telefone: '',
      email: '',
      cep: '',
      numero_residencia: '',
        
    }
  });

  const onSubmit = (data: FormValues) => {
    submitAsync(data);
  };

  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Criando beneficiário...');

  const submitAsync = async (data: FormValues) => {
    setLoading(true);
    setLoadingMessage('Criando beneficiário...');

    // backend espera campos textuais como query params e o arquivo em multipart body
    // validar presença do arquivo (foto_cabelo) se o backend exigir
    if (!data.imagem || data.imagem.length === 0) {
      setLoading(false);
      alert('É necessário anexar uma foto do cabelo (foto_cabelo).');
      return;
    }

    const form = new FormData();
    // anexar apenas o arquivo no body
    form.append('foto_cabelo', data.imagem[0]);

    // montar params conforme o erro do backend (fields expected in query)
    const numero_residenciaInt = Number(data.numero_residencia);
    const params: Record<string, string> = {
      nome: data.nome || '',
      data_nascimento: data.data_nascimento || '',
      cpf: data.cpf || '',
      cep: data.cep || '',
      numero_residencia: Number.isNaN(numero_residenciaInt) ? '0' : String(Math.floor(numero_residenciaInt)),
      telefone: data.telefone || 'N/A',
      email: data.email || 'N/A',
    };

    // (observacao removido) - não enviar campo observação

    try {
      const created = await api.createBeneficiario(form, params);
      setLoading(false);
      reset();
      onClose();
      console.log('Beneficiário criado:', created);
    } catch (err: unknown) {
      setLoading(false);
      const error = err as { response?: { status?: number; data?: unknown }; message?: string };
      const status = error?.response?.status;
      const respData = error?.response?.data as Record<string, unknown> | undefined;
      const serverMsg = respData?.['message'] ?? (respData ? JSON.stringify(respData) : error?.message);
      if (status && status !== 200) {
        alert(`Erro ${status}: ${JSON.stringify(serverMsg)}`);
      } else {
        alert(`Erro ao criar beneficiário: ${serverMsg || 'Erro desconhecido'}`);
      }
      console.error('Erro criando beneficiário:', error);
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-container">

        <div className="popup-header">
          <div className="popup-title">Registro de Novo Beneficiário</div>
          <button className="popup-close" onClick={onClose}>×</button>
        </div>

        <form className="popup-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="popup-field">
            <div className="image-upload">
              <Controller
                control={control}
                name="imagem"
                render={({ field }) => (
                  <>
                    <div className="file-input-container">
                      <input
                        type="text"
                        className="file-input-field"
                        value={field.value?.[0]?.name || "Selecione uma foto do seu cabelo"}
                        readOnly
                      />
                      <button
                        type="button"
                        className="novo-arquivo"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Selecionar Arquivo
                      </button>
                    </div>

                    <input
                      type="file"
                      ref={(e) => { fileInputRef.current = e; }}
                      onChange={(e) => field.onChange(e.target.files)}
                      style={{ display: "none" }}
                    />
                  </>
                )}
              />
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>Nome Completo*</label>
              <input
                type="text"
                placeholder="Digite o nome completo"
                {...register('nome')}
              />
            </div>

            <div className="popup-field">
              <label>Data de Nascimento*</label>
              <input
                type="date"
                {...register('data_nascimento')}
              />
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>CPF*</label>
              <input
                type="text"
                placeholder="000.000.000-00"
                {...register('cpf')}
              />
            </div>

            <div className="popup-field">
              <label>Telefone*</label>
              <input
                type="text"
                placeholder="(00) 00000-0000"
                {...register('telefone')}
              />
            </div>
          </div>

          <div className="popup-field">
            <label>E-mail</label>
            <input
              type="text"
              placeholder="email@exemplo.com"
              {...register('email')}
            />
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>CEP*</label>
              <input
                type="text"
                placeholder="CEP do local"
                {...register('cep')}
              />
            </div>

            <div className="popup-field">
              <label>Número*</label>
              <input
                type="text"
                placeholder="Número do local"
                {...register('numero_residencia')}
              />
            </div>
          </div>

          {/* Observações removido por solicitação */}

          <div className="popup-actions">
            <button type="button" className="popup-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="popup-save" >
              Adicionar
            </button>
          </div>

        </form>

      </div>
      <LoadingPopup isOpen={loading} mensagem={loadingMessage} />
    </div>
  );
};

export default PopUpCriar;
