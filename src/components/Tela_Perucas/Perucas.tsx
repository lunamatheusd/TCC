import { PlusIcon, Search } from 'lucide-react';
import { useEffect, useState, useCallback } from 'react';
import PopUpEditar from './PopUp_Editar/PopUp_Editar'
import PopUpCriar from './PopUp_Criar/PopUpCriar';
import { PopUpVer } from './PopUp_Ver/PopUp_Ver';
import PopUpDelet from '../PopUpExcluir/PopUpDelet';
import './Perucas.css'
import LoadingPopup from '../LoadingPopup/LoadingPopup';
import api from '../../services/api';
import type { Peruca } from '../../services/api';

export function GestaoPerucas() {
 const [showNovaPeruca, setShowNovaPeruca] = useState(false)
 const [showEditPeruca, setShowEditPeruca] = useState(false)
 const [showVerPeruca, setShowVerPeruca] = useState(false)
 const [showExcluirPeruca, setShowExcluirPeruca] = useState(false)
 const [items, setItems] = useState<Peruca[]>([]);
 const [selectedPeruca, setSelectedPeruca] = useState<Peruca | null>(null)
 const [currentPage, setCurrentPage] = useState(1);
 const itemsPerPage = 5;
 const totalItems = items.length;
 const totalPages = Math.ceil(totalItems / itemsPerPage);
 const startIndex = (currentPage - 1) * itemsPerPage;
 const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
 const visible = items.slice(startIndex, endIndex);
 const [isLoading, setIsLoading] = useState(false);
 // 1. Adicionado estado para forçar a recarga após exclusão/criação/edição
 const [refreshTrigger, setRefreshTrigger] = useState(0); 

 // Função para carregar os dados
 const loadPerucas = useCallback(async (mounted: boolean) => {
  setIsLoading(true);
  try {
   const res = await api.listperuca();
   if (mounted) setItems(res as Peruca[]);
  } catch (err) {
   console.error(err);
   alert('Falha ao carregar perucas.');
  } finally {
   if (mounted) setIsLoading(false);
  }
 }, []);

 // Função para disparar a recarga da lista (usada pelos popups de Criação e Edição)
 const triggerRefresh = useCallback(() => {
  setRefreshTrigger(prev => prev + 1);
 }, []);

 // Use o refreshTrigger na dependência para recarregar quando uma ação (como exclusão) for concluída.
 useEffect(() => {
  let mounted = true;
  loadPerucas(mounted);
  return () => { mounted = false; };
 }, [loadPerucas, refreshTrigger]); 

 // Função para lidar com a exclusão e o loading
 const handleDeleteConfirm = async () => {
  if (!selectedPeruca?._id) return;

  setShowExcluirPeruca(false);
  const perucaIdToDelete = selectedPeruca._id;
  setSelectedPeruca(null); 
  
  setIsLoading(true);

  try {
   await api.deletePeruca(perucaIdToDelete);
   alert('Peruca excluída com sucesso!');
   
   triggerRefresh(); // Dispara a recarga da lista após exclusão

  } catch (err) {
   console.error(err);
   alert('Falha ao excluir a peruca.');
  } finally {
   setIsLoading(false);
  }
 };
 
 // Funções de onClose para cada popup (agora incluindo o triggerRefresh)
 const handleClosePopUpCriar = () => {
  setShowNovaPeruca(false);
  triggerRefresh(); // Recarrega após criação
 };

 const handleClosePopUpEditar = () => {
  setShowEditPeruca(false);
  setSelectedPeruca(null);
  triggerRefresh(); // Recarrega após edição
 };

 const handleClosePopUpVer = () => {
  setShowVerPeruca(false);
  setSelectedPeruca(null);
  // Não precisa de triggerRefresh
 };

 const handleClosePopUpDelet = () => {
  setShowExcluirPeruca(false);
  setSelectedPeruca(null);
 };
 


 return (
  <div className="container">
   <div className="header">
    <h2 className="title">Gestão de Perucas</h2>

    <button className="btn-primary" onClick={() => setShowNovaPeruca(true)}>
     <PlusIcon size={18} style={{ marginRight: '4px' }} />
     <span >Nova Peruca</span>
    </button>
   </div>
   {/* PopUp de Criar - Usando handleClosePopUpCriar */}
   {showNovaPeruca && <PopUpCriar onClose={handleClosePopUpCriar} />} 

   <div className="search-filter">
    <input
     type="text"
     placeholder="Buscar Peruca..."
     className="search-input"
    />

    <div className="filter-buttons">
     <button className="btn-outline">
      <Search size={16} style={{ marginRight: '4px' }} />
      <span>Pesquisar</span>
     </button>
    </div>
   </div>

   <LoadingPopup isOpen={isLoading} mensagem="Carregando perucas..." />

   <div className="table-container">
    <table className="table">
     <thead>
      <tr>
       <th>ID</th>
       <th>Tipo</th>
       <th>Data</th>
       <th>Status</th>
       <th>Beneficiario</th>
       <th>Ações</th>
      </tr>
     </thead>

     <tbody>
      {visible.map(perucas => (
       <tr key={perucas._id}>
        <td>
         <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="avatar">{perucas._id}</div>
          <span>{perucas._id}</span>
         </div>
        </td>

        <td>{perucas.tipo_peruca}</td>
        <td>{new Date(perucas.data_entrega).toLocaleDateString()}</td>
        <td>{perucas.status}</td>
        <td>{typeof perucas.beneficiario === 'object' ? (perucas.beneficiario as any).nome ?? String(perucas.beneficiario) : String(perucas.beneficiario)}</td>

        <td>
         <div className="actions">
          <button className="action-btn">
           <span onClick={() => { setSelectedPeruca(perucas); setShowEditPeruca(true); }}>Editar</span>
          </button>
          <button className="action-btn">
           <span onClick={() => { setSelectedPeruca(perucas); setShowVerPeruca(true); }}>Ver</span>
          </button>
          <button className="action-btn">
           <span onClick={() => { setSelectedPeruca(perucas); setShowExcluirPeruca(true); }}>Excluir</span>
          </button>
         </div>
         {/* PopUp de Editar - Usando handleClosePopUpEditar */}
         {showEditPeruca && selectedPeruca && (
          <PopUpEditar data={selectedPeruca as any} onClose={handleClosePopUpEditar} />
         )}
         {/* PopUp de Ver - Usando handleClosePopUpVer */}
         {showVerPeruca && selectedPeruca && (
          <PopUpVer data={selectedPeruca as any} onClose={handleClosePopUpVer} />
         )}
        </td>
       </tr>
      ))}
     </tbody>

    </table>
   </div>

   {/* PopUpDelet - Usando handleClosePopUpDelet no onClose */}
   {showExcluirPeruca && selectedPeruca && (
    <PopUpDelet
     isOpen={showExcluirPeruca}
     onConfirm={handleDeleteConfirm} 
     onClose={handleClosePopUpDelet} /> 
   )}

   <div className="pagination">
    <div>{`Mostrando ${startIndex + 1} a ${endIndex} de ${totalItems} resultados`}</div>

    <div className="pagination-controls">
     <button className="page-btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Anterior</button>
     {Array.from({ length: totalPages }).map((_, idx) => (
      <button
       key={idx + 1}
       className={`page-btn ${currentPage === idx + 1 ? 'active' : ''}`}
       onClick={() => setCurrentPage(idx + 1)}
      >
       {idx + 1}
      </button>
     ))}
     <button className="page-btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>Próxima</button>
    </div>

   </div>

  </div>
 );
}