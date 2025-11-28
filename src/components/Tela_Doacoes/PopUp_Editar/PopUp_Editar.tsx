import { useState, useEffect, useCallback } from "react";
import ReactDOM from "react-dom";
import "./PopUp_Editar.css";
import api from "../../../services/api"; // Certifique-se de que o caminho está correto
import { AxiosError } from "axios";

// ------------------------------------
// Interfaces
// ------------------------------------

// Interface dos dados
export type DataProps = {
  _id?: number | string;
  comprimento: number;
  tipo_cabelo: string;
  doador: string;
  origem: string;
  status: string;
  data: string; // Esperamos uma string no formato 'YYYY-MM-DD' para o input type="date"
  observacao: string;
  telefone?: string;
  email?: string;
};

// Dados padrão para inicialização
const defaultData: DataProps = {
  comprimento: 0,
  tipo_cabelo: "",
  doador: "",
  origem: "",
  status: "",
  data: "",
  observacao: "",
  telefone: "",
  email: "",
};

type Props = {
  onClose: (updated?: boolean) => void;
  data?: DataProps;
};

// ------------------------------------
// Componente
// ------------------------------------

export const PopUpEditar: React.FC<Props> = ({ onClose, data }) => {
  // Use o operador de coalescência nula (??) com a desestruturação para garantir todos os campos
  const initialForm = { ...defaultData, ...(data || {}) };
  // Garante que o comprimento seja um número
  initialForm.comprimento = Number(initialForm.comprimento || 0);

  const [form, setForm] = useState<DataProps>(initialForm);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Hook para atualizar o formulário quando a prop 'data' mudar
  useEffect(() => {
    if (data) {
      // Garante que todos os campos opcionais estejam presentes e o comprimento seja um número
      const updateData = {
        ...defaultData,
        ...data,
        comprimento: Number(data.comprimento || 0),
      };

      // Formatação da data para o input type="date" (YYYY-MM-DD)
      // Se a data vier como um timestamp ou objeto Date, precisa ser formatada
      if (updateData.data && updateData.data.includes('T')) {
         updateData.data = updateData.data.substring(0, 10);
      }

      setForm(updateData);
    }
    setError(null);
  }, [data]);

  // Função genérica para manipular a mudança de estado
  const handleChange = useCallback(<K extends keyof DataProps>(key: K, value: DataProps[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  // Handler para salvar as alterações
  const handleSave = async () => {
    if (!form._id) {
      const msg = "Erro: ID da doação ausente para atualização.";
      setError(msg);
      alert(msg);
      return;
    }

    // A API pode esperar um objeto com apenas os campos que mudaram (Partial<DataProps>)
    // mas vamos enviar o formulário completo por simplicidade aqui,
    // garantindo que o `comprimento` seja numérico.
    const doacaoParaAtualizar: DataProps = {
      ...form,
      comprimento: Number(form.comprimento),
    };
    
    // Remove os campos opcionais vazios se a API preferir
    // (Opcional, dependendo da sua API)
    // if (!doacaoParaAtualizar.telefone) delete doacaoParaAtualizar.telefone;
    // if (!doacaoParaAtualizar.email) delete doacaoParaAtualizar.email;

    setIsLoading(true);
    setError(null);

    try {
      // Assumindo que a função na API é: api.updateDoacao(id, dados)
      // Como a função na sua sugestão de API usa `id: number | string, changes: Partial<Doacao>`
      await api.updateDoacao(form._id, doacaoParaAtualizar);

      alert("✅ Doação atualizada com sucesso!");
      onClose(true); // Indica que houve atualização
    } catch (err: Error | unknown) {
      console.error("Erro ao atualizar doação:", err);
      const msg = "Falha ao salvar. Verifique a conexão ou os dados inseridos.";
      setError(msg);
      alert(err.response?.data?.message || msg);
    } finally {
      setIsLoading(false);
    }
  };

  // Renderiza o PopUp usando Portal
  return ReactDOM.createPortal(
    <div className="popup-overlay" onClick={() => onClose(false)}>
      <div className="popup" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>

        {/* HEADER */}
        <div className="popup-header">
          <div className="header-left">
            <div>
              <h2 className="popup-title">{form.doador || "Nova Doação"}</h2>
              <div className="popup-subtitle">
                {form.origem || "Doação de Cabelo"} • {form.tipo_cabelo || "Tipo não definido"}
              </div>
            </div>
          </div>
          <button className="popup-close" onClick={() => onClose(false)} aria-label="Fechar">×</button>
        </div>

        {/* BODY */}
        <div className="popup-body edit-body">
          

          <div className="form-col">
            <div className="form-row">
              <label htmlFor="doador">Nome do Doador</label>
              <input
                id="doador"
                value={form.doador || ""}
                onChange={(e) => handleChange("doador", e.target.value)}
              />
            </div>

            <div className="form-row">
              <label htmlFor="telefone">Telefone</label>
              <input
                id="telefone"
                type="tel" // Use type tel
                value={form.telefone || ""}
                onChange={(e) => handleChange("telefone", e.target.value)}
              />
            </div>

            <div className="form-row">
              <label htmlFor="tipo_cabelo">Tipo de Cabelo</label>
              <select
                id="tipo_cabelo"
                value={form.tipo_cabelo || ""}
                onChange={(e) => handleChange("tipo_cabelo", e.target.value)}
              >
                <option value="" disabled>Selecione</option>
                <option value="Liso">Liso</option>
                <option value="Ondulado">Ondulado</option>
                <option value="Cacheado">Cacheado</option> {/* Adicionado Cacheado */}
                <option value="Crespo">Crespo</option>
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="origem">Origem da Doação</label>
              <select
                id="origem"
                value={form.origem || ""}
                onChange={(e) => handleChange("origem", e.target.value)}
              >
                <option value="" disabled>Selecione</option>
                <option value="Ponto de coleta">Ponto de coleta</option>
                <option value="Evento">Evento</option>
                <option value="Envio direto">Envio direto</option> {/* Adicionado Envio direto */}
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                value={form.status || ""}
                onChange={(e) => handleChange("status", e.target.value)}
              >
                <option value="" disabled>Selecione</option>
                <option value="Pendente">Pendente</option> {/* Mais claro que Em Análise */}
                <option value="Aprovada">Aprovada</option>
                <option value="Rejeitada">Rejeitada</option>
              </select>
            </div>
          </div>

          <div className="form-col">
            <div className="form-row">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email" // Use type email
                value={form.email || ""}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>

            <div className="form-row">
              <label htmlFor="data">Data da Doação</label>
              <input
                id="data"
                type="date"
                value={form.data || ""}
                onChange={(e) => handleChange("data", e.target.value)}
              />
            </div>

            <div className="form-row">
              <label htmlFor="comprimento">Comprimento (cm)</label>
              <input
                id="comprimento"
                type="number"
                min="0" // Garante valor positivo
                value={form.comprimento === 0 ? "" : form.comprimento}
                // Garante que o valor seja um número, ou 0 se vazio, e atribui à chave 'comprimento'
                onChange={(e) => handleChange("comprimento", Number(e.target.value))}
              />
            </div>

            {/* Mantidos para alinhamento de layout */}
            <div className="form-row placeholder"></div>
            <div className="form-row placeholder"></div>
          </div>

          <div className="form-row fullwidth">
            <label htmlFor="observacao">Observações</label>
            <textarea
              id="observacao"
              rows={4}
              value={form.observacao || ""}
              onChange={(e) => handleChange("observacao", e.target.value)}
            />
          </div>

        </div>

        {/* FOOTER */}
        <div className="popup-footer">
          <button className="btn-cancel" onClick={() => onClose(false)} disabled={isLoading}>
            Cancelar
          </button>

          <button className="btn-save" onClick={handleSave} disabled={isLoading || !form._id}>
            {isLoading ? "Salvando..." : "Salvar Alterações"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};