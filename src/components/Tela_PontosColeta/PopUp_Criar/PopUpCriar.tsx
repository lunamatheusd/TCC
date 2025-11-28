import React, { useRef } from 'react';
import './PopUpCriar.css';
import { useForm, Controller } from 'react-hook-form';

interface Props {
  onClose: () => void
}

type FormData = {
  imagem: FileList | null;
  nome: string;
  contato: string;
  endereco: string;
  observacao: string;
}

export const PopUpCriar: React.FC<Props> = ({
  onClose
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { register, control, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      imagem: null,
      nome: '',
      contato: '',
      endereco: '',
      observacao: ''
    }
  });

  const onSubmit = (data: FormData) => {
    console.log('Novo ponto de coleta:', data);
    onClose();
    reset();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <div className="popup-header">
          <div>
            <div className="popup-title">300 Barber Shop</div>
            <div className="popup-subtitle">Ponto de Coleta</div>
          </div>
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
                        value={field.value?.[0]?.name || "Selecione a foto do Ponto de Coleta"}
                        readOnly
                      />
                      <button
                        type="button"
                        className="novo-arquivo"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Novo Arquivo
                      </button>
                    </div>
                    <input type="file" ref={(e) => { fileInputRef.current = e; }} onChange={(e) => field.onChange(e.target.files)} style={{ display: "none" }}/>
                  </>
                )}
              />
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>Nome do Estabelecimento</label>
              <input
                type="text"
                placeholder="Digite o nome do estabelecimento..."
                {...register('nome')}
              />
            </div>
          </div>

          <div className="popup-row">
            <div className="popup-field">
              <label>Contato</label>
              <input
                type="text"
                placeholder="Telefone ou e-mail de contato"
                {...register('contato')}
              />
            </div>
          </div>
          <div className="popup-field">
            <label>Endereço</label>
            <input
              type="text"
              placeholder="Digite o endereço do estabelecimento..."
              {...register('endereco')}
            />
          </div>

          <div className="popup-field">
            <label>Observação</label>
            <textarea
              {...register('observacao')}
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
    </div>
  );
};

export default PopUpCriar;
