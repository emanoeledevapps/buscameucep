import { ibgeApi } from "@api";
import { viaCepApi } from "../../api/viaCepApi";
import { StateApiProps, ZipCodeApiProps } from "./types";

async function getZipCodeDetails(zipCode: string): Promise<ZipCodeApiProps> {
  const response = await viaCepApi.get<ZipCodeApiProps>(`/ws/${zipCode}/json`)
  return response.data
}

async function getStates(): Promise<StateApiProps[]> {
  const response = await ibgeApi.get<StateApiProps[]>('/localidades/estados');
  return response.data;
}

export const zipCodeApi = {
  getZipCodeDetails,
  getStates
}