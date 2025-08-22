export interface ZipCodeProps {
  zipCode: string;
  publicPlace: string;
  complement: string;
  unit: string;
  neighborhood: string;
  locality: string;
  uf: string;
  state: string;
  region: string;
  ibge: number;
  gia: number;
  ddd: number;
  siafi: number;
  zipCodeNotFound?: boolean;
}

export interface ZipCodeApiProps {
  cep: string;
  logradouro: string;
  complemento: string;
  unidade: string;
  bairro: string;
  localidade: string;
  uf: string;
  estado: string;
  regiao: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
  erro?: boolean;
}

export interface StateApiProps {
  id: number;
  sigla: string;
  nome: string;
  regiao: {
    id: string;
    sigla: string;
    nome: string;
  }
}

export interface StateProps {
  id: number;
  acronym: string;
  name: string;
  region: {
    id: string;
    acronym: string;
    name: string;
  }
}