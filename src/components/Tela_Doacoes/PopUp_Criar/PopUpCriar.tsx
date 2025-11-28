import React, { useState } from 'react';
import './PopUpCriar.css';
import { useForm } from 'react-hook-form';
import LoadingPopup from '../../LoadingPopup/LoadingPopup';
import api, { Doacao } from '../../../services/api';
import axios from 'axios';

interface Props {
  onClose: () => void
}

type FormData = {
  comprimento: number | null;
  tipo_cabelo: string;
  doador: string;
  origem: string;
  status: string;
  data: string;
  telefone?: string;
  email?: string;
  observacao: string;
  is_used: boolean;
}

export const PopUpCriar: React.FC<Props> = ({
  onClose
}) => {
  const { register, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      comprimento: null,
      tipo_cabelo: '',
      doador: '',
      origem: '',
      status: '',
      data: '',
      telefone: '',
      email: '',
      observacao: '',
      is_used: false
    }
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const res = await api.createDoacao(data as unknown as Partial<Doacao>);
      const status = res.status;
      // aceite 200 ou 201 como sucesso
      if (status !== 200 && status !== 201) {
        const msg = (res.data as unknown as { message?: string })?.message || JSON.stringify(res.data) || 'Erro desconhecido';
        alert(`Falha ao criar doação (status ${status}): ${msg}`);
      } else {
        console.log('Doação criada:', res.data);
        alert('Doação registrada com sucesso');
        reset();
        onClose();
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        const msg = err.response?.data?.message || err.message;
        alert(`Erro ao registrar doação (status ${status ?? 'sem status'}): ${msg}`);
      } else {
        alert('Erro ao registrar doação.');
      }
      console.error('Erro ao criar doação', err);
    } finally {
      setIsLoading(false);
    }
  };

  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <div className="popup-header">
          <div>
            <div className="popup-title">Registro de Nova Doação</div>
          </div>
          <button className="popup-close" onClick={onClose}>×</button>
        </div>

        <form className="popup-form" onSubmit={handleSubmit(onSubmit)}>

          <div className="popup-row">
            <div className="popup-field">
              <label>Nome do Doador*</label>
              <input
                type="text"
                placeholder="Digite o nome do doador..."
                {...register('doador', { required: true })}
              />
            </div>
            <div className="popup-field">
              <label>E-mail</label>
              <input
                type="email"
                placeholder="email@exemplo.com"
                {...register('email')}
              />
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>Telefone</label>
              <input
                type="text"
                placeholder="(00) 00000-0000"
                {...register('telefone')}
              />
            </div>
            <div className="popup-field">
              <label>Data*</label>
              <input
                type="date"
                {...register('data', { required: true })}
              />
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>Tipo de Cabelo*</label>
              <select
                {...register('tipo_cabelo', { required: true })}
              >
                <option value="">Selecione...</option>
                <option value="Liso">Liso</option>
                <option value="Ondulado">Ondulado</option>
                <option value="Encaracolado">Encaracolado</option>
                <option value="Crespo">Crespo</option>
              </select>
            </div>
            <div className="popup-field">
              <label>Comprimento (cm)*</label>
              <input
                type="number"
                step="0.1"
                placeholder="Ex: 30"
                {...register('comprimento', { required: true, valueAsNumber: true })}
              />
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>Origem*</label>
              <select
                {...register('origem', { required: true })}
              >
                <option value="">Selecione...</option>
                <option value="Evento">Evento</option>
                <option value="Ponto de coleta">Ponto de coleta</option>
              </select>
            </div>
            <div className="popup-field">
              <label>Status*</label>
              <select {...register('status', { required: true })}>
                <option value="">Selecione...</option>
                <option value="Recebida">Recebida</option>
                <option value="Em Avaliação">Em Avaliação</option>
                <option value="Aprovada">Aprovada</option>
                <option value="Recusada">Recusada</option>
              </select>
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>Observação*</label>
              <textarea
                placeholder="Informações adicionais sobre a doação"
                {...register('observacao', { required: true, maxLength: 200 })}
              />
            </div>

            <div className="popup-field">
              <label style={{ display: 'block', marginTop: '8px' }}>
                <input type="checkbox" {...register('is_used')} />
                &nbsp;Doação já utilizada
              </label>
            </div>
          </div>

          <div className="popup-actions">
            <button type="button" className="popup-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="popup-save">
              Adicionar
            </button>
          </div>
        </form>
        <LoadingPopup isOpen={isLoading} mensagem="Criando doação..." />
      </div>
    </div>
  );
};

export default PopUpCriar;
