import { PlusIcon, Search } from 'lucide-react';
import { useEffect, useState, useMemo, useCallback } from 'react'; // Importar useCallback
import PopUpCriar from './PopUp_Criar/PopUpCriar';
import { PopUpEditar } from './PopUp_Editar/PopUpEditar';
import PopUpVer from './PopUp_Ver/PopUp_Ver';
import PopUpDelet from '../PopUpExcluir/PopUpDelet';
import './Beneficiarios.css'
import LoadingPopup from '../LoadingPopup/LoadingPopup';
import api from '../../services/api';
import type { Beneficiario } from '../../services/api';

export function GestaoBeneficiarios() {
 const [showNovoBeneficiario, setShowNovoBeneficiario] = useState(false)
 const [showEditar, setShowEditar] = useState(false)
 const [showVerBeneficiario, setShowVerBeneficiario] = useState(false)
 const [showExcluirBeneficiario, setShowExcluirBeneficiario] = useState(false)
 const [items, setItems] = useState<Beneficiario[]>([]);
 const [selectedBeneficiario, setSelectedBeneficiario] = useState<Beneficiario | null>(null)

 // 1. NOVO ESTADO: Contador para forçar o re-fetch
 const [dataVersion, setDataVersion] = useState(0);

 // 2. NOVO ESTADO para o termo de busca
 const [searchTerm, setSearchTerm] = useState('');

 const [currentPage, setCurrentPage] = useState(1);
 const itemsPerPage = 5;

 const [isLoading, setIsLoading] = useState(false);
 const [deleteLoading, setDeleteLoading] = useState(false);

 // 3. FUNÇÃO DE RE-FETCH: Extrair a lógica de busca
 const fetchBeneficiarios = useCallback(async () => {
  setIsLoading(true);
  try {
   const res = await api.listbeneficiario();
   // Corrigido: `items` deve ser atualizado apenas se o componente estiver montado.
   setItems(res as Beneficiario[]); 
  } catch (err) {
   console.error(err);
   alert('Falha ao carregar beneficiários.');
  } finally {
   setIsLoading(false);
  }
 }, []); // useCallbacks sem dependências

 // 4. USEEFFECT MODIFICADO: Depende do `dataVersion` para re-fetch
 useEffect(() => {
  let mounted = true;
  // Wrap da chamada de busca dentro do `mounted` check
  const fetchData = async () => {
   if (mounted) {
    await fetchBeneficiarios();
   }
  }
  fetchData();

  return () => { mounted = false; };
 }, [dataVersion, fetchBeneficiarios]); // Adicionar dataVersion e fetchBeneficiarios (que é estável)

 // 5. FUNÇÃO PARA FORÇAR O RE-FETCH
 const handleRefetch = () => {
  setDataVersion(prev => prev + 1);
  setCurrentPage(1); // Opcional: Voltar para a primeira página após o update
 };

 // --- Lógica de Filtragem (Inalterada) ---
 const filteredItems = useMemo(() => {
  if (!searchTerm) {
   return items;
  }
  const lowerCaseSearchTerm = searchTerm.toLowerCase();
 
  return items.filter(beneficiary => {
   const nome = beneficiary.nome?.toLowerCase() || '';
   const email = beneficiary.email?.toLowerCase() || '';
   const telefone = beneficiary.telefone?.toLowerCase() || '';
   const cep = beneficiary.cep?.toLowerCase() || '';
  
   return nome.includes(lowerCaseSearchTerm) ||
      email.includes(lowerCaseSearchTerm) ||
      telefone.includes(lowerCaseSearchTerm) ||
      cep.includes(lowerCaseSearchTerm);
  });
 }, [items, searchTerm]);

 // ... (Lógica de Paginação inalterada) ...
 const totalItems = filteredItems.length;
 const totalPages = Math.ceil(totalItems / itemsPerPage);
 const startIndex = (currentPage - 1) * itemsPerPage;
 const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
 const visible = filteredItems.slice(startIndex, endIndex);

 // Efeito para redefinir a página atual para 1 sempre que o termo de busca mudar
 useEffect(() => {
  setCurrentPage(1);
 }, [searchTerm]);

 // Função para lidar com a mudança no campo de busca
 const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  setSearchTerm(event.target.value);
 };

 const handleSearchClick = () => {
  console.log(`Pesquisando por: ${searchTerm}`);
 };

 // 6. FUNÇÕES DE FECHAMENTO DE POPUP (MODIFICADAS)
 // A função de fechamento agora chama handleRefetch
 const handleCloseCriar = async (success: boolean = false) => {
  setShowNovoBeneficiario(false);
  await fetchBeneficiarios()
  if (success) {
   handleRefetch();
  }
 };

 const handleCloseEditar = (success: boolean = false) => {
  setShowEditar(false);
  setSelectedBeneficiario(null);
  if (success) {
   handleRefetch();
  }
 };

 const handleCloseVer = () => {
  setShowVerBeneficiario(false);
  setSelectedBeneficiario(null);
  // PopUpVer geralmente não precisa de re-fetch, mas você pode adicionar se necessário
 };

 // 7. LÓGICA DE EXCLUSÃO MODIFICADA
 const handleConfirmDelete = async (beneficiario: Beneficiario) => {
  setDeleteLoading(true);
  try {
   await api.deleteBeneficiario(beneficiario._id as string | number);
   setShowExcluirBeneficiario(false);
   setSelectedBeneficiario(null);
   // Forçar re-fetch após a exclusão bem-sucedida
   handleRefetch(); 
  } catch (err) {
   console.error('Erro ao excluir beneficiario', err);
   alert('Falha ao excluir beneficiário.');
  } finally {
   setDeleteLoading(false);
  }
 };

 const handleCloseExcluir = () => {
  setShowExcluirBeneficiario(false);
  setSelectedBeneficiario(null);
 };


 return (
  <div className="container">
   <div className="header">
    <h2 className="title">Gestão de Beneficiarios</h2>

    <button className="btn-primary" onClick={() => setShowNovoBeneficiario(true)}>
     <PlusIcon size={18} style={{ marginRight: '4px' }} />
     <span >Novo Beneficiario</span>
    </button>
   </div>
   {/* 8. Passar a função de fechamento modificada para PopUpCriar */}
   {showNovoBeneficiario && <PopUpCriar onClose={handleCloseCriar} />}
   <LoadingPopup isOpen={isLoading} mensagem="Carregando beneficiários..." />
   <LoadingPopup isOpen={deleteLoading} mensagem="Excluindo beneficiário..." />

   {/* ... (Search and Filter Inalterado) ... */}
   <div className="search-filter">
    <input
     type="text"
     placeholder="Buscar Beneficiario..."
     className="search-input"
     value={searchTerm}
     onChange={handleSearchChange}
    />

    <div className="filter-buttons">
     <button className="btn-outline" onClick={handleSearchClick}>
      <Search size={16} style={{ marginRight: '4px' }} />
      <span>Pesquisar</span>
     </button>
    </div>
   </div>
   {/* ... (Table Inalterada) ... */}
   <div className="table-container">
    <table className="table">
     <thead>
      <tr>
       <th>Nome</th>
       <th>Contato</th>
       <th>CEP</th>
       <th>Data de Cadastro</th>
       <th>Ações</th>
      </tr>
     </thead>

     <tbody>
      {visible.map(beneficiary => (
       <tr key={beneficiary.id}>
        <td>
         <div style={{ display: 'flex', alignItems: 'center' }}>
          <div className="avatar">{beneficiary.nome?.charAt(0) || 'B'}</div>
          <span>{beneficiary.nome}</span>
         </div>
        </td>

        <td className="contact">{`${beneficiary.email} - ${beneficiary.telefone}`}</td>
        <td>{beneficiary.cep}</td>
        <td>{beneficiary.created_at ? new Date(beneficiary.created_at).toLocaleDateString() : '-'}</td>

        <td>
         <div className="actions">
          <button className="action-btn">
           <span onClick={() => { setSelectedBeneficiario(beneficiary); setShowEditar(true); }}>Editar</span>
          </button>
          <button className="action-btn">
           <span onClick={() => { setSelectedBeneficiario(beneficiary); setShowVerBeneficiario(true); }}>Ver</span>
          </button>
          <button className='action-btn'>
           <span onClick={() => { setSelectedBeneficiario(beneficiary); setShowExcluirBeneficiario(true); }}>Excluir</span>
          </button>
         </div>
         {/* 9. Passar as funções de fechamento modificadas para os PopUps */}
         {showVerBeneficiario && selectedBeneficiario && (
          <PopUpVer data={selectedBeneficiario} onClose={handleCloseVer} />
         )}
         {showEditar && selectedBeneficiario && (
          <PopUpEditar data={selectedBeneficiario} onClose={handleCloseEditar} />
         )}
         {showExcluirBeneficiario && selectedBeneficiario && (
          <PopUpDelet
           isOpen={showExcluirBeneficiario}
           onClose={handleCloseExcluir}
           onConfirm={() => selectedBeneficiario && handleConfirmDelete(selectedBeneficiario)}
          />)}
        </td>
       </tr>
      ))}
     </tbody>
    </table>
   
    {/* ... (No Results and Pagination Inalterado) ... */}
    {totalItems === 0 && !isLoading && (
      <div className="no-results">
       {searchTerm ? 'Nenhum beneficiário encontrado com o termo de busca.' : 'Nenhum beneficiário cadastrado.'}
      </div>
     )}
    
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
       disabled={totalPages === 0}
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