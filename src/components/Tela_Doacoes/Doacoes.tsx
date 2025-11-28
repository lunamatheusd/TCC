import { PlusIcon, Search } from 'lucide-react';
import { useEffect, useState, useCallback } from 'react';
import PopUpCriar from './PopUp_Criar/PopUpCriar';
import './Doacoes.css'
import { PopUpEditar } from './PopUp_Editar/PopUp_Editar';
import { PopUpVer } from './PopUp_Ver/PopUp_Ver';
import PopUpDelet from '../PopUpExcluir/PopUpDelet';
import LoadingPopup from '../LoadingPopup/LoadingPopup';
import api from '../../services/api';
import type { Doacao } from '../../services/api';

export function GestaoDoacoes() {
 // --- Estados de Controle de Pop-ups ---
 const [showNovaDoacao, setShowNovaDoacao] = useState(false);
 const [showEditarDoacao, setShowEditarDoacao] = useState(false);
 const [showVerDoacao, setShowVerDoacao] = useState(false);
 const [showExcluirDoacao, setShowExcluirDoacao] = useState(false);
 
 // --- Estados de Dados e Carregamento ---
 const [items, setItems] = useState<Doacao[]>([]);
 const [selectedDoacao, setSelectedDoacao] = useState<Doacao | null>(null);
 const [isLoading, setIsLoading] = useState(false);
 // Gatilho para recarregar os dados após CRUD
 const [refreshTrigger, setRefreshTrigger] = useState(0); 

 // --- Estados de Paginação ---
 const [currentPage, setCurrentPage] = useState(1);
 const itemsPerPage = 5;
 const totalItems = items.length;
 const totalPages = Math.ceil(totalItems / itemsPerPage);
 const startIndex = (currentPage - 1) * itemsPerPage;
 const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
 const visibleItems = items.slice(startIndex, endIndex); // Renomeado para clareza

 // Função para carregar os dados
 const loadDoacoes = useCallback(async (mounted: boolean) => {
  setIsLoading(true);
  try {
   const res = await api.listdoacao();
   if (mounted) setItems(res as Doacao[]);
  } catch (err) {
   console.error(err);
   alert('Falha ao carregar doações.');
  } finally {
   if (mounted) setIsLoading(false);
  }
 }, []);

 // Use o refreshTrigger para recarregar.
 useEffect(() => {
  let mounted = true;
  loadDoacoes(mounted);
  // Reinicia a paginação para a primeira página ao recarregar
  setCurrentPage(1); 
  return () => { mounted = false; };
 }, [loadDoacoes, refreshTrigger]);

 // Função unificada para fechar popups (criar, ver, editar, excluir) e recarregar a lista
 const handlePopupClose = (shouldRefresh = true) => {
  setShowNovaDoacao(false);
  setShowEditarDoacao(false);
  setShowVerDoacao(false);
  setShowExcluirDoacao(false);
  setSelectedDoacao(null);
  // Dispara a recarga da lista se necessário
  if (shouldRefresh) {
   setRefreshTrigger(prev => prev + 1);
  }
 };

 // Funções auxiliares para ações na tabela (melhora a clareza do JSX)
 const handleEdit = (doacao: Doacao) => {
  setSelectedDoacao(doacao);
  setShowEditarDoacao(true);
 };

 const handleView = (doacao: Doacao) => {
  setSelectedDoacao(doacao);
  setShowVerDoacao(true);
 };
 
 const handleDelete = (doacao: Doacao) => {
 setSelectedDoacao(doacao); // Certifique-se de que o item está selecionado
 setShowExcluirDoacao(true); // Abre o popup
 };

 // Função assíncrona para lidar com a exclusão
 const handleDeleteConfirm = async () => {
  if (!selectedDoacao?._id) return;

  // Fecha o modal de exclusão (sem recarregar) e limpa o item selecionado.
  handlePopupClose(false); 
  
  setIsLoading(true);

  try {
   await api.deleteDoacao(selectedDoacao._id);
   alert('Doação excluída com sucesso!');
   
   // Dispara a recarga da lista
   setRefreshTrigger(prev => prev + 1);

  } catch (err) {
   console.error(err);
   alert('Falha ao excluir a doação.');
  } finally {
   setIsLoading(false);
  }
 };

 // Renderização
 return (
  <div className="container">
   {/* --- HEADER --- */}
   <div className="header">
    <h2 className="title">Gestão de Doações</h2>

    <button className="btn-primary" onClick={() => setShowNovaDoacao(true)}>
     <PlusIcon size={18} style={{ marginRight: '4px' }} />
     <span>Nova Doação</span>
    </button>
   </div>
   
   {/* --- BUSCA E FILTRO (Faltou a lógica de busca/filtro) --- */}
   <div className="search-filter">
    <input 
     type="text" 
     placeholder="Buscar Doação..." 
     className="search-input"
     // Adicione aqui os handlers para a lógica de busca/filtro
    />

    <div className="filter-buttons">
     <button className="btn-outline">
      <Search size={16} style={{ marginRight: '4px' }} />
      <span>Pesquisar</span>
     </button>
    </div>
   </div>

   {/* --- TABELA DE DADOS --- */}
   <div className="table-container">
    <table className="table">
     <thead>
      <tr>
       <th>Nome</th>
       <th>Tipo do Cabelo</th>
       <th>Comprimento</th>
       <th>Status</th>
       <th>Data</th>
       <th>Origem</th>
       <th>Ações</th>
      </tr>
     </thead>

     <tbody>
      {visibleItems.map(doacao => (
       <tr key={doacao._id}>
        <td>
         <div style={{ display: 'flex', alignItems: 'center' }}>
          {/* Alterado: 'D' é o fallback, doador?.charAt(0) garante a verificação de null */}
          <div className="avatar">{doacao.doador ? doacao.doador.charAt(0) : 'D'}</div>
          <span>{doacao.doador}</span>
         </div>
        </td>

        <td>{doacao.tipo_cabelo}</td>
        <td>{doacao.comprimento}</td>
        <td>{doacao.status}</td>
        <td>{doacao.data}</td>
        <td>{doacao.origem}</td>

        <td>
         <div className="actions">
          <button className="action-btn" onClick={() => handleEdit(doacao)}>
           <span>Editar</span>
          </button>
          <button className="action-btn" onClick={() => handleView(doacao)}>
           <span>Ver</span>
          </button>
          <button className='action-btn' onClick={() => handleDelete(doacao)}>
           <span>Excluir</span>
          </button>
         </div>
        </td>
       </tr>
      ))}
     </tbody>
    </table>
   </div>

   {/* --- PAGINAÇÃO --- */}
   <div className="pagination">
    {/* Alterado: Corrigido o cálculo para mostrar o intervalo correto */}
    <div>{`Mostrando ${totalItems > 0 ? startIndex + 1 : 0} a ${endIndex} de ${totalItems} resultados`}</div> 

    <div className="pagination-controls">
     <button 
      className="page-btn" 
      onClick={() => setCurrentPage(p => Math.max(1, p - 1))} 
      disabled={currentPage === 1}
     >
      Anterior
     </button>
     {Array.from({ length: totalPages }).map((_, idx) => (
      <button
       key={idx + 1}
       className={`page-btn ${currentPage === idx + 1 ? 'active' : ''}`}
       onClick={() => setCurrentPage(idx + 1)}
      >
       {idx + 1}
      </button>
     ))}
     <button 
      className="page-btn" 
      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} 
      disabled={currentPage === totalPages || totalPages === 0} // totalPages === 0 para desabilitar se não houver itens
     >
      Próxima
     </button>
    </div>
    
   </div>
   
   {/* --- POP-UPS RENDERIZADOS CONDICIONALMENTE NA RAIZ --- */}

   {showNovaDoacao && <PopUpCriar onClose={() => handlePopupClose()} />}

   {showEditarDoacao && selectedDoacao && (
    <PopUpEditar data={selectedDoacao} onClose={() => handlePopupClose()} />
   )}
   
   {showVerDoacao && selectedDoacao && (
    <PopUpVer data={selectedDoacao} onClose={() => handlePopupClose(false)} /> // Não precisa recarregar só para ver
   )}
   
   {showExcluirDoacao && selectedDoacao && (
    <PopUpDelet
    isOpen={showExcluirDoacao}
     onConfirm={handleDeleteConfirm}
     onClose={() => handlePopupClose(false)} // Fecha sem recarregar, o confirm é que recarrega
          // PROPRIEDADE ADICIONADA: Passa a mensagem com o nome do doador
     message={`Tem certeza que deseja excluir a doação de ${selectedDoacao.doador}?`}
    />
   )}

   <LoadingPopup isOpen={isLoading} mensagem="Carregando doações..." />
  </div>
 );
}