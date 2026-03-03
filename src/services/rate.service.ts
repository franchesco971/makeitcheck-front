import Rate from '../models/Rate';
import fetchWrapper from './fetchWrapper';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:12800';

class RateService {
  async getRates(): Promise<Rate[]> {
    const response = await fetchWrapper.get<{ 'hydra:member': Rate[] }>(`${API_URL}/api/rates`);
    return response['hydra:member'];
  }

  async getRate(id: string | number): Promise<Rate> {
    return await fetchWrapper.get<Rate>(`${API_URL}/api/rates/${id}`);
  }

  async postRate(rate: Partial<Rate>): Promise<Rate> {
    return await fetchWrapper.post<Rate>(`${API_URL}/api/rates`, rate);
  }

  async putRate(id: string | number, rate: Partial<Rate>): Promise<Rate> {
    return await fetchWrapper.put<Rate>(`${API_URL}/api/rates/${id}`, rate);
  }

  async deleteRate(id: string | number): Promise<void> {
    await fetchWrapper.delete(`${API_URL}/api/rates/${id}`);
  }
}

export default new RateService();
