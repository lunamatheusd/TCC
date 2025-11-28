import React, { useRef, useState } from "react";
import ReactDOM from "react-dom";
import "./PopUp_Ver.css";

// Interface CORRIGIDA para refletir os campos do modelo de dados (Doacao)
type DataProps = {
    // Campos do modelo:
    _id?: number | string;
    doador: string;        // Mapeia para name (doador)
    email?: string;
    telefone?: string;     // Mapeia para phone (telefone)
    data: string;          // Mapeia para donationDate (data)
    tipo_cabelo: string;   // Mapeia para hairType (tipo_cabelo)
    comprimento: number;   // Mapeia para length (comprimento)
    origem: string;        // Mapeia para origin (origem)
    status: string;
    observacao: string;    // Mapeia para observations (observacao)
    
    // O modelo não tem campos específicos para qualidade/tratamentos, mas mantive 
    // a tipagem `qualidade` e `tipo` (tratamentos químicos) para completar o formulário 
    // de visualização (se eles vierem de outra fonte/campo oculto no modelo).
    // Caso contrário, estes campos devem ser removidos.
    qualidade?: string; 
    tipo?: string; 
};

// Dados padrão/Exemplo
const defaultData: DataProps = {
    doador: "Carolina Mendes",
    email: "carolina@gmail.com",
    telefone: "(11) 98765-4321",
    data: "2023-06-18", // Usando formato YYYY-MM-DD para compatibilidade com <input type="date">
    tipo_cabelo: "Liso",
    comprimento: 30,
    origem: "Campanha Externa",
    status: "Aprovado",
    qualidade: "Boa",
    tipo: "Não",
    observacao:
        "Doação de excelente qualidade, cabelo bem cuidado e dentro dos padrões.",
};

type Props = {
    onClose: () => void;
    data?: DataProps;
};

export const PopUpVer: React.FC<Props> = ({ onClose, data }) => {
    const overlayRef = useRef<HTMLDivElement | null>(null);
    
    // Inicializa com 'data' ou com 'defaultData' se não houver 'data'
    const [form] = useState<DataProps>(data ?? defaultData);

    function onOverlayClick(e: React.MouseEvent) {
        if (e.target === overlayRef.current) onClose();
    }
    
    // Corrigindo o valor do comprimento para exibição
    const comprimentoDisplay = form.comprimento ? `${form.comprimento} cm` : 'N/A';
    
    // Tratando campo inexistente no modelo (Endereço - adress)
    const enderecoDisplay = "N/A - (Não mapeado no modelo de dados)";

    // Tratando campo inexistente no modelo (Cor - coloredHair)
    const corDisplay = "N/A - (Não mapeado no modelo de dados)";


    return ReactDOM.createPortal(
        <div className="popup-overlay" ref={overlayRef} onMouseDown={onOverlayClick}>
            <div className="popup" role="dialog" aria-modal="true">
                <div className="popup-header">
                    <div className="header-left">
                        <div className="popup-title">Detalhes da Doação: **{form.doador}**</div>
                    </div>
                    <button className="popup-close" onClick={onClose}>×</button>
                </div>

                <div className="popup-body doa-body">

                    <div className="detail-col">
                        {/* Mapeado: name -> doador */}
                        <div className="detail-row">
                            <label>Nome do Doador</label>
                            <div className="value">{form.doador}</div>
                        </div>

                        {/* REMOVIDO: Endereço (adress) - Não está no seu modelo Doacao(Document) */}
                         <div className="detail-row">
                            <label>Endereço</label>
                            <div className="value">{enderecoDisplay}</div>
                        </div>

                        {/* Mapeado: phone -> telefone */}
                        <div className="detail-row">
                            <label>Telefone</label>
                            <div className="value">{form.telefone}</div>
                        </div>

                        {/* Mapeado: hairType -> tipo_cabelo */}
                        <div className="detail-row">
                            <label>Tipo de Cabelo</label>
                            <div className="value">{form.tipo_cabelo}</div>
                        </div>

                        {/* Mapeado: origin -> origem */}
                        <div className="detail-row">
                            <label>Origem da Doação</label>
                            <div className="value">{form.origem}</div>
                        </div>
                    </div>

                    <div className="detail-col">
                        {/* Mapeado: email -> email */}
                        <div className="detail-row">
                            <label>E-mail</label>
                            <div className="value">{form.email}</div>
                        </div>

                        {/* Mapeado: donationDate -> data */}
                        <div className="detail-row">
                            <label>Data da Doação</label>
                            {/* Formata a data se for necessário, mas exibe o que está em 'data' */}
                            <div className="value">{form.data}</div> 
                        </div>

                        {/* Mapeado: length -> comprimento */}
                        <div className="detail-row">
                            <label>Comprimento</label>
                            <div className="value">{comprimentoDisplay}</div>
                        </div>
                        
                        {/* Campo Status (Adicionado do modelo) */}
                        <div className="detail-row">
                            <label>Status</label>
                            <div className="value">
                                <span className={`badge status-${form.status?.toLowerCase().replace(/\s/g, '-')}`}>
                                    {form.status}
                                </span>
                            </div>
                        </div>
                        
                        {/* Tratamentos Químicos (tipo) - Se você precisar desse campo, ele está mapeado para 'tipo' */}
                        <div className="detail-row">
                            <label>Tratamentos Químicos</label>
                            <div className="value">{form.tipo ?? corDisplay}</div>
                        </div>
                        
                    </div>

                    {/* Observações (observacao) */}
                    <div className="detail-row fullwidth observations">
                        <label>Observações</label>
                        <div className="value">{form.observacao}</div>
                    </div>
                </div>

                {/* FECHAR NO FINAL — FIX */}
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