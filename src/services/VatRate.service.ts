import fetchWrapper from './fetchWrapper';
import { API_URL } from '../config';
import { VatRate } from '../models/Contract.';

class VatRateService {
  async getVatRates(): Promise<VatRate[]> {
    const response: any = await fetchWrapper.get(API_URL + 'vat_rates')
    return response['member'];
  }

  async getVatRate(id: number): Promise<VatRate> {
    return await fetchWrapper.get<VatRate>(API_URL + 'vat_rates/' + id)
  }
}

export default new VatRateService();
