import { PlusIcon, Search } from 'lucide-react';
import { useEffect, useState, useMemo } from 'react'; // Importe useMemo
import PopUpCriar from './PopUp_Criar/PopUpCriar';
import PopUpEditar from './PopUp_Editar/PopUp_Editar';
import { PopUpVer } from './PopUp_Ver/PopUp_Ver';
import PopUpDelet from '../PopUpExcluir/PopUpDelet';
import './PontoColeta.css'
import LoadingPopup from '../LoadingPopup/LoadingPopup';
import api from '../../services/api';
import type { PontoColeta } from '../../services/api';

export function GestaoPontoColeta() {
 const [showNovoPonto, setShowNovoPonto] = useState(false)
 const [showEditarPonto, setShowEditarPonto] = useState(false)
 const [showVerPonto, setShowVerPonto] = useState(false)
 const [showExcluirPonto, setShowExcluirPonto] = useState(false)
 const [items, setItems] = useState<PontoColeta[]>([]);
 const [selectedPonto, setSelectedPonto] = useState<PontoColeta | null>(null)
 const [currentPage, setCurrentPage] = useState(1);
 const [isLoading, setIsLoading] = useState(false);

 // 1. Novo estado para o termo de pesquisa
 const [searchTerm, setSearchTerm] = useState('');

 useEffect(() => {
  let mounted = true;
  (async () => {
   setIsLoading(true);
   try {
    const res = await api.listpontoColeta();
    if (mounted) setItems(res as PontoColeta[]);
   } catch (err) {
    console.error(err);
    alert('Falha ao carregar pontos de coleta.');
   } finally {
    if (mounted) setIsLoading(false);
   }
  })();
  return () => { mounted = false; };
 }, []);

 // 2. Lógica de filtragem com useMemo
 const filteredItems = useMemo(() => {
  if (!searchTerm) {
   return items;
  }

  const lowerCaseSearchTerm = searchTerm.toLowerCase();

  return items.filter(ponto => {
   return (
    ponto.nome?.toLowerCase().includes(lowerCaseSearchTerm) ||
    ponto.contato?.toLowerCase().includes(lowerCaseSearchTerm) ||
    ponto.endereco?.toLowerCase().includes(lowerCaseSearchTerm)
   );
  });
 }, [items, searchTerm]);

 // 3. Lógica de Paginação Atualizada
 const itemsPerPage = 5;
 const totalItems = filteredItems.length; // Use a lista filtrada
 const totalPages = Math.ceil(totalItems / itemsPerPage);
 const startIndex = (currentPage - 1) * itemsPerPage;
 const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
 const visibleItems = filteredItems.slice(startIndex, endIndex); // Use a lista filtrada

 // 4. Efeito para redefinir a página ao pesquisar
 useEffect(() => {
  setCurrentPage(1);
 }, [searchTerm]);


 return (
  <div className="container">
   <div className="header">
    <h2 className="title">Gestão de Pontos de Coleta</h2>

    <button className="btn-primary" onClick={() => setShowNovoPonto(true)}>
     <PlusIcon size={18} style={{ marginRight: '4px' }} />
     <span >Novo Ponto de Coleta</span>
    </button>
   </div>
   {showNovoPonto && <PopUpCriar onClose={() => setShowNovoPonto(false)} />}

   <div className="search-filter">
    <input
     type="text"
     placeholder="Buscar Ponto de Coleta..."
     className="search-input"
     value={searchTerm} // Vincular o valor
     onChange={(e) => setSearchTerm(e.target.value)} // Atualizar o estado
    />

    <div className="filter-buttons">
     <button className="btn-outline">
      <Search size={16} style={{ marginRight: '4px' }} />
      <span>Pesquisar</span> {/* Este botão é apenas visual, a pesquisa ocorre ao digitar */}
     </button>
    </div>
   </div>

   <LoadingPopup isOpen={isLoading} mensagem="Carregando pontos de coleta..." />

   <div className="table-container">
    <table className="table">
     <thead>
      <tr>
       <th>Nome do Estabelecimento</th>
       <th>Contato</th>
       <th>Endereço</th>
       <th>Observação</th>
       <th>Ações</th>
      </tr>
     </thead>

     <tbody>
      {visibleItems.map(beneficiary => ( // Use a nova lista
       <tr key={beneficiary.id}>
        <td>
         <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="avatar">{beneficiary.nome?.charAt(0) || 'P'}</div>
          <span>{beneficiary.nome}</span>
         </div>
        </td>

        <td className="contact">{beneficiary.contato}</td>
        <td>{beneficiary.endereco}</td>
        <td>{beneficiary.observacao}</td>

        <td>
         <div className="actions">
          <button className="action-btn">
           <span onClick={() => { setSelectedPonto(beneficiary); setShowEditarPonto(true); }}>Editar</span>
          </button>
          <button className="action-btn">
           <span onClick={() => { setSelectedPonto(beneficiary); setShowVerPonto(true); }}>Ver</span>
          </button>
          <button className="action-btn">
           <span onClick={() => { setSelectedPonto(beneficiary); setShowExcluirPonto(true); }}>Excluir</span>
          </button>
         </div>
         {showEditarPonto && selectedPonto && (
          <PopUpEditar data={selectedPonto} onClose={() => { setShowEditarPonto(false); setSelectedPonto(null); }} />
         )}
         {showVerPonto && selectedPonto && (
          <PopUpVer data={selectedPonto} onClose={() => { setShowVerPonto(false); setSelectedPonto(null); }} />
         )}
         {showExcluirPonto && (
          <PopUpDelet
          isOpen={showExcluirPonto}
          onClose={() => { setShowExcluirPonto(false); setSelectedPonto(null); }}/>) }
        </td>
       </tr>
      ))}
     </tbody>

    </table>
   </div>

   <div className="pagination">
    <div>{`Mostrando ${startIndex + 1} a ${endIndex} de ${totalItems} resultados`}</div>

    <div className="pagination-controls">
     <button className="page-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Anterior</button>
     {Array.from({ length: totalPages }).map((_, idx) => (
      <button
       key={idx + 1}
       className={`page-btn ${currentPage === idx + 1 ? 'active' : ''}`}
       onClick={() => setCurrentPage(idx + 1)}
       disabled={totalPages === 0} // Desabilitar se não houver páginas
      >
       {idx + 1}
      </button>
     ))}
     <button className="page-btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0}>Próxima</button>
    </div>

   </div>

  </div>
 );
}