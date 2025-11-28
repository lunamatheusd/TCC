// Serviços API com axios (usa axios.create sempre e fornece fallback mock em caso de erro)
import axios, { AxiosResponse } from 'axios';
// tipos do backend (definidos a partir dos schemas fornecidos)

// Vite expõe variáveis via import.meta.env — tipamos apenas o que precisamos

const BASE_URL = "https://hair4hope-backend.onrender.com"

// Sempre criamos a instância; se BASE_URL estiver vazia, as chamadas serão relativas.
const axiosInstance = axios.create({ baseURL: BASE_URL || '' });

export interface Beneficiario {
  id?: number | string;
  nome: string;
  data_nascimento: string; // ISO date string
  cpf: string;
  telefone?: string;
  email?: string;
  cep?: string;
  numero_residencia?: string;
  foto_cabelo?: string;
  _id?: string | number;
  // compatibilidade com UI existente
  contato?: string;
  status?: string;
  created_at?: string;
}

export interface Doacao {
  _id?: number | string;
  comprimento: number;
  tipo_cabelo: string;
  doador: string;
  origem: string;
  status: string;
  data: string; 
  telefone?: string;
  email?: string;
  observacao?: string;
  tipo?: string;
  qualidade?: string;
}

export interface Peruca {
  _id?: number | string;
  nome: string;
  doacoes: Array<number | string> | Doacao[];
  status: string;
  tipo_peruca: string;
  data_envio: string;
  data_entrega?: string;
  beneficiario: number | string | Beneficiario;
  observacoes?: string;
  // compatibilidade com UI
  tipo?: string;
  data?: string;
}
// Ponto de Coleta conforme o schema fornecido (adaptado para frontend)
export interface PontoColeta {
  id?: number | string;
  nome: string;
  contato?: string; // opcional, default 'N/A' no backend
  endereco: string;
  observacao?: string;
}
// NOTE: This service layer uses `axios.create` directly. Errors are propagated to callers.

// ---- Beneficiários ----
export async function listbeneficiario(): Promise<Beneficiario[]> {
  const res = await axiosInstance.get('/beneficiario');
  return res.data as Beneficiario[];
}

export async function findBeneficiarioById(id: number | string): Promise<Beneficiario | undefined> {
  const res = await axiosInstance.get(`/beneficiario/${id}`);
  return res.data as Beneficiario;
}

export async function createBeneficiario(payload: Partial<Beneficiario> | FormData, params?: Record<string, unknown>): Promise<Beneficiario> {
  // Quando `payload` for um FormData, enviamos multipart/form-data.
  if (payload instanceof FormData) {
    const res = await axiosInstance.post('/beneficiario/create', payload as FormData, { params });
    return res.data as Beneficiario;
  }
  const res = await axiosInstance.post('/beneficiario/create', payload, { params });
  return res.data as Beneficiario;
}

export async function updateBeneficiario(id: number | string, changes: Partial<Beneficiario>): Promise<Beneficiario | undefined> {
  const res = await axiosInstance.put(`/beneficiario/${id}`, changes);
  return res.data as Beneficiario;
}

export async function deleteBeneficiario(id: number | string): Promise<boolean> {
  await axiosInstance.delete(`/beneficiario/${id}`);
  return true;
}

// ---- Doações ----
export async function listdoacao(): Promise<Doacao[]> {
  const res = await axiosInstance.get('/doacao');
  return res.data as Doacao[];
}

export async function findDoacaoById(id: number | string): Promise<Doacao | undefined> {
  const res = await axiosInstance.get(`/doacao/${id}`);
  return res.data as Doacao;
}

export async function createDoacao(payload: Partial<Doacao>): Promise<AxiosResponse<Doacao>> {
  const res = await axiosInstance.post('/doacao/create', payload);
  return res as AxiosResponse<Doacao>;
}

export async function updateDoacao(id: number | string, changes: Partial<Doacao>): Promise<Doacao | undefined> {
  const res = await axiosInstance.patch(`/doacao/${id}`, changes);
  return res.data as Doacao;
}

export async function deleteDoacao(id: number | string): Promise<boolean> {
  await axiosInstance.delete(`/doacao/${id}`);
  return true;
}

// ---- peruca ----
export async function listperuca(): Promise<Peruca[]> {
  const res = await axiosInstance.get('/peruca/all');
  return res.data as Peruca[];
}

export async function findPerucaById(id: number | string): Promise<Peruca | undefined> {
  const res = await axiosInstance.get(`/peruca/${id}`);
  return res.data as Peruca;
}

export async function createPeruca(payload: Partial<Peruca>): Promise<Peruca> {
  const res = await axiosInstance.post('/peruca/create', payload);
  return res.data as Peruca;
}

export async function updatePeruca(id: number | string, changes: Partial<Peruca>): Promise<Peruca | undefined> {
  const res = await axiosInstance.put(`/peruca/${id}`, changes);
  return res.data as Peruca;
}

export async function deletePeruca(id: number | string): Promise<boolean> {
  await axiosInstance.delete(`/peruca/${id}`);
  return true;
}

// ---- ponto de Coleta ----
export async function listpontoColeta(): Promise<PontoColeta[]> {
  const res = await axiosInstance.get('/ponto');
  return res.data as PontoColeta[];
}

export async function findPontoById(id: number | string): Promise<PontoColeta | undefined> {
  const res = await axiosInstance.get(`/ponto/${id}`);
  return res.data as PontoColeta;
}

export async function createPonto(payload: Partial<PontoColeta>): Promise<PontoColeta> {
  const res = await axiosInstance.post('/ponto', payload);
  return res.data as PontoColeta;
}

export async function updatePonto(id: number | string, changes: Partial<PontoColeta>): Promise<PontoColeta | undefined> {
  const res = await axiosInstance.patch(`/ponto/${id}`, changes);
  return res.data as PontoColeta;
}

export async function deletePonto(id: number | string): Promise<boolean> {
  await axiosInstance.delete(`/ponto/${id}`);
  return true;
}

const api = {   
  // beneficiario
  listbeneficiario,
  findBeneficiarioById,
  createBeneficiario,
  updateBeneficiario,
  deleteBeneficiario,
  // doacao
  listdoacao,
  findDoacaoById,
  createDoacao,
  updateDoacao,
  deleteDoacao,
  // peruca
  listperuca,
  findPerucaById,
  createPeruca,
  updatePeruca,
  deletePeruca,
  // ponto
  listpontoColeta,
  findPontoById,
  createPonto,
  updatePonto,
  deletePonto,
};

export default api;
