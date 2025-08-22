import { StateApiProps, StateProps, ZipCodeApiProps, ZipCodeProps } from "./types";

function toZipCodeDetails(responseApi: ZipCodeApiProps): ZipCodeProps {
  return {
    neighborhood: responseApi.bairro,
    zipCode: responseApi.cep,
    complement: responseApi.complemento,
    ddd: parseInt(responseApi.ddd),
    gia: parseInt(responseApi.gia),
    ibge: parseInt(responseApi.ibge),
    siafi: parseInt(responseApi.siafi),
    locality: responseApi.localidade,
    publicPlace: responseApi.logradouro,
    region: responseApi.regiao,
    state: responseApi.estado,
    uf: responseApi.uf,
    unit: responseApi.unidade,
    zipCodeNotFound: responseApi.erro
  }
}

function parseState(data: StateApiProps): StateProps {
  return {
    id: data.id,
    acronym: data.sigla,
    name: data.nome,
    region: {
      id: data.regiao.id,
      acronym: data.regiao.sigla,
      name: data.regiao.nome
    }
  }
}

export const zipCodeAdapter = {
  toZipCodeDetails,
  parseState
}