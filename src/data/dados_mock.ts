// Dados mock (em português) para uso nas telas
export const beneficiarios = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  nome: `Beneficiário ${i + 1}`,
  contato: `(11) 9${String(10000000 + i).slice(-8)}\nbeneficiario${i + 1}@exemplo.com`,
  status: i % 3 === 0 ? 'Aguardando' : i % 3 === 1 ? 'Em Andamento' : 'Concluído',
  dataCadastro: '10/06/2023'
}));

export const doacoes = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  nomeDoador: `Doador ${i + 1}`,
  tipo: ['Liso', 'Ondulado', 'Encaracolado'][i % 3],
  comprimento: `${20 + (i % 5) * 5}cm`,
  qualidade: ['Boa', 'Média', 'Baixa'][i % 3],
  data: '10/06/2023',
  origem: i % 2 === 0 ? 'Campanha Externa' : 'Ponto de Coleta'
}));

export const perucas = Array.from({ length: 24 }).map((_, i) => ({
  id: `PERUCA-2023${String(i + 1).padStart(3, '0')}`,
  tipo: i % 2 === 0 ? 'Peruca Feminina' : 'Peruca Masculina',
  data: '10/06/2023',
  status: ['Pronta', 'Em preparo', 'Não começado'][i % 3],
  beneficiario: i % 4 === 0 ? 'Não Atribuído' : `Beneficiário ${i + 1}`
}));

export const pontosColeta = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  nome: `Ponto ${i + 1} - Barbershop`,
  contato: `(11) 9${String(10000000 + i).slice(-8)}\ncontato${i + 1}@exemplo.com`,
  endereco: `Endereço ${i + 1}, Bairro Exemplo, Cidade`,
  observacao: ''
}));

export default { beneficiarios, doacoes, perucas, pontosColeta };
