import React, { useState, useEffect } from 'react';
import './PopUpCriar.css';
import { useForm } from 'react-hook-form';
import LoadingPopup from '../../LoadingPopup/LoadingPopup';
import api, { Peruca, Beneficiario, Doacao } from '../../../services/api';

// Interface para o objeto de Doação (como virá do backend)
interface DoacaoObj {
  doador: string;
  _id: string; // Usaremos este como o valor real a ser enviado
}

interface Props {
  onClose: () => void;
  initialData?: Partial<Peruca>;
  isEdit?: boolean;
  perucaId?: string | number;
  onSaved?: (updated: Peruca) => void;
}

type FormData = {
  status: string;
  dataEnvio: string;
  tipoPeruca: string;
  prevEntrega: string;
  beneficiario: string;
  observacoes: string;
}

export const PopUpCriar: React.FC<Props> = ({ onClose, initialData, isEdit = false, perucaId, onSaved }) => {
  const { register, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      status: initialData?.status ?? '',
      dataEnvio: initialData?.data_envio ? String(initialData.data_envio).slice(0,10) : '',
      tipoPeruca: initialData?.tipo_peruca ?? '',
      prevEntrega: initialData?.data_entrega ? String(initialData.data_entrega).slice(0,10) : '',
      beneficiario: initialData?.beneficiario ? String(initialData.beneficiario as unknown) : '',
      observacoes: initialData?.observacoes ?? ''
    }
  });

  // PopUpCriar.tsx (Parte relevante)

const [doacoesDisponiveis, setDoacoesDisponiveis] = useState<Doacao[]>([]);

useEffect(() => {
    const loadDoacoes = async () => {
        try {
            const res = await api.listdoacao();
            
            setDoacoesDisponiveis(res);
            
        } catch (error) {
            console.error("Erro ao carregar lista de doações:", error);
        }
    };

    loadDoacoes();
}, []); 


  const [doacoesInputs, setDoacoesInputs] = useState<string[]>(
    initialData?.doacoes 
      ? (Array.isArray(initialData.doacoes) 
          ? (initialData.doacoes as unknown[]).map(String) 
          : [String(initialData.doacoes)]) 
      : [""] // Inicia com um campo vazio
  );
  
  const [beneficiarios, setBeneficiarios] = useState<Beneficiario[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Enviando peruca...');

  const handleChange = (idx: number, value: string) => {
    setDoacoesInputs((prev) => {
      const arr = [...prev];
      arr[idx] = value;
      return arr;
    });
  };
  
  const addDoacaoInput = () => {
    setDoacoesInputs((prev) => [...prev, ""]);
  };

  const removeDoacaoInput = (idx: number) => {
    if (doacoesInputs.length > 1) {
      setDoacoesInputs((prev) => prev.filter((_, i) => i !== idx));
    }
  };

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await api.listbeneficiario();
        if (!mounted) return;
        setBeneficiarios(res);
      } catch (e) {
        console.error('Erro carregando beneficiarios', e);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  const onSubmit = (data: FormData) => {
    submitAsync(data);
  };

  const submitAsync = async (data: FormData) => {
    setLoading(true);
    setLoadingMessage('Enviando peruca...');

    // O payload continuará enviando os _id's (strings)
    const payload: Partial<Peruca> = {
      nome: data.tipoPeruca || 'Peruca',
      // Os valores selecionados (os _id's) já estão em doacoesInputs
      doacoes: doacoesInputs.map((s) => s.trim()).filter(Boolean), 
      status: data.status || '',
      tipo_peruca: data.tipoPeruca || '',
      data_envio: data.dataEnvio || '',
      data_entrega: data.prevEntrega || '',
      beneficiario: data.beneficiario
        ? (isNaN(Number(data.beneficiario)) ? data.beneficiario : Number(data.beneficiario))
        : undefined,
      observacoes: data.observacoes || '',
    };

    try {
      if (isEdit) {
        const id = perucaId ?? initialData?.id;
        if (!id) {
          alert('ID da peruca ausente. Não foi possível atualizar.');
          setLoading(false);
          return;
        }
        const updated = await api.updatePeruca(String(id), payload as Partial<Peruca>);
        setLoading(false);
        if (onSaved && updated) onSaved(updated);
        onClose();
        console.log('Peruca atualizada:', updated);
      } else {
        const created = await api.createPeruca(payload);
        setLoading(false);
        reset();
        setDoacoesInputs([""]);
        onClose();
        if (onSaved && created) onSaved(created);
        console.log('Peruca criada:', created);
      }
    } catch (err: unknown) {
      setLoading(false);
      const error = err as { response?: { status?: number; data?: unknown }; message?: string };
      const status = error?.response?.status;
      const respData = error?.response?.data as Record<string, unknown> | undefined;
      const serverMsg = respData?.['message'] ?? (respData ? JSON.stringify(respData) : error?.message);
      if (status && status !== 200) {
        alert(`Erro ${status}: ${JSON.stringify(serverMsg)}`);
      } else {
        alert(`Erro ao enviar peruca: ${serverMsg || 'Erro desconhecido'}`);
      }
      console.error('Erro enviando peruca:', error);
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <div className="popup-header">
          <div>
            <div className="popup-title">Nova Peruca</div>
          </div>
          <button className="popup-close" onClick={onClose}>×</button>
        </div>

        <form className="popup-form" onSubmit={handleSubmit(onSubmit)}>
          <div className='popup-row'>
            <div className="popup-field">
              <label>Status</label>
              <select {...register('status')}>
                <option>Selecione o status...</option>
                <option>Pronto</option>
                <option>Em preparo</option>
                <option>Não começado</option>
                <option>Enviado</option>
                <option>Entregue</option>
              </select>
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>Tipo da Peruca</label>
              <select {...register('tipoPeruca')}>
                <option>Selecione o tipo da peruca...</option>
                <option>Liso</option>
                <option>Ondulado</option>
                <option>Encaracolado</option>
                <option>Crespo</option>
              </select>
            </div>
            <div className="popup-field">
              <label>Data de Envio</label>
              <input
                type="date"
                {...register('dataEnvio')}
              />
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>Beneficiario</label>
              <select {...register('beneficiario')}>
                <option value="">Selecione o beneficiario...</option>
                {beneficiarios.map((b) => (
                  <option key={String(b.id)} value={String(b._id)}>{b.nome}</option>
                ))}
              </select>
            </div>
            <div className="popup-field">
              <label>Previsão de Entrega</label>
              <input
                type="date"
                {...register('prevEntrega')}
              />
            </div>
          </div>

          <div className="popup-field">
            <label>Doações Utilizadas</label>
            {doacoesInputs.map((val, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 8 }}>
                <select
                  value={val}
                  onChange={e => handleChange(idx, e.target.value)}
                  style={{ flex: 1, padding: '8px 10px', borderRadius: '4px', border: '1px solid #ccc' }}
                >
                  <option value="" disabled>Selecione uma doação...</option>
                  {/* 🔄 2. Mapeamento dos objetos DoacaoObj */}
                  {doacoesDisponiveis.map((doacao) => (
                    <option 
                      key={doacao._id} 
                      value={doacao._id} // O valor enviado é o _id
                    >
                      {`${doacao.doador} (ID: ${doacao._id})`} {/* O texto visível é o nome do doador */}
                    </option>
                  ))}
                </select>
                
                {/* Botão de Adicionar (+) */}
                {idx === doacoesInputs.length - 1 && (
                  <button 
                    type="button" 
                    aria-label="Adicionar campo" 
                    onClick={addDoacaoInput} 
                    style={{ fontWeight: 'bold', fontSize: 18, width: 28, height: 28, borderRadius: 14, border: '1px solid #ccc', background: '#f5f5f5' }}
                  >
                    +
                  </button>
                )}
                
                {/* Botão de Remover (-) - Visível se houver mais de um campo */}
                {doacoesInputs.length > 1 && (
                  <button 
                    type="button" 
                    aria-label="Remover campo" 
                    onClick={() => removeDoacaoInput(idx)} 
                    style={{ fontWeight: 'bold', fontSize: 18, width: 28, height: 28, borderRadius: 14, border: '1px solid #ccc', background: '#f5f5f5' }}
                  >
                    -
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="popup-field">
            <label>Observações</label>
            <textarea
              {...register('observacoes')}
            />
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
      </div>
      <LoadingPopup isOpen={loading} mensagem={loadingMessage} />
    </div>
  );
};

export default PopUpCriar;