import { StateProps, ZipCodeProps } from "./types";
import { zipCodeAdapter } from "./zipCodeAdapter";
import { zipCodeApi } from "./zipCodeApi";

async function getZipCodeDetails(zipCode: string): Promise<ZipCodeProps> {
  const response = await zipCodeApi.getZipCodeDetails(zipCode);
  return zipCodeAdapter.toZipCodeDetails(response);
}

async function getStates(): Promise<StateProps[]> {
  const response = await zipCodeApi.getStates();
  return response.map(zipCodeAdapter.parseState);
}

export const zipCodeService = {
  getZipCodeDetails,
  getStates
}