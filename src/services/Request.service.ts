import fetchWrapper from './fetchWrapper';
import { API_URL } from '../config';
import Request from '../models/Request';
import AbstractService from './AbstractService';
import utils from './utils';
import authService from './auth.service';
import { RequestStatus } from '@/utils/requestStatus';

class RequestService extends AbstractService {
  public static readonly ITEM_NAME = "requests";

  async getRequests(term: string = "", group: string = "", property: string = ""): Promise<Request[]> {
    let localResponse = this.getLocalStorage(this.getItemName(RequestService.ITEM_NAME, term, group, property)) as Request[]|null
    if (localResponse) {
      return localResponse
    }

    const response: any = await fetchWrapper.get(API_URL + RequestService.ITEM_NAME + utils.addParameters(term, group, property))
    let requests = <Request[]>response['member'];
    this.setLocalStorage(requests, this.getItemName(RequestService.ITEM_NAME, term, group, property))
    return requests
  }

  async getAllRequestsWithPagination(page: number = 1, itemsPerPage: number = 30): Promise<{ requests: Request[], totalItems: number }> {
    const response: any = await fetchWrapper.get(`${API_URL}${RequestService.ITEM_NAME}?page=${page}&itemsPerPage=${itemsPerPage}`)
    return {
      requests: response['member'] || [],
      totalItems: response['hydra:totalItems'] || response['totalItems'] || 0
    }
  }

  async getMyRequests(): Promise<{ requests: Request[], total: number }> {
    try {
      // Récupérer l'utilisateur courant pour filtrer ses demandes
      const currentUser = authService.getCurrentUser()
      if (!currentUser?.id) {
        return { requests: [], total: 0 }
      }
      
      const response: any = await fetchWrapper.get(`${API_URL}${RequestService.ITEM_NAME}?provider.id=${currentUser.id}`)
      const requests = <Request[]>response['member']
      const total = response['hydra:totalItems'] || requests.length
      return { requests, total }
    } catch (error) {
      console.error('Error fetching my requests:', error)
      return { requests: [], total: 0 }
    }
  }

  async getMyRequestsAsList(): Promise<Request[]> {
    try {
      // Récupérer l'utilisateur courant pour filtrer ses demandes
      const currentUser = authService.getCurrentUser()
      if (!currentUser?.id) {
        return []
      }
      
      const response: any = await fetchWrapper.get(`${API_URL}${RequestService.ITEM_NAME}?provider.id=${currentUser.id}`)
      return <Request[]>response['member']
    } catch (error) {
      console.error('Error fetching my requests:', error)
      return []
    }
  }

  async postRequest(request: Partial<Request>): Promise<Request> {
    return await fetchWrapper.post<Request>(`${API_URL}${RequestService.ITEM_NAME}`, request);
  }

  async updateRequest(id: string | number, request: Partial<Request>): Promise<Request> {
    return await fetchWrapper.put<Request>(`${API_URL}${RequestService.ITEM_NAME}/${id}`, request);
  }

  async deleteRequest(id: string | number): Promise<void> {
    await fetchWrapper.delete(`${API_URL}${RequestService.ITEM_NAME}/${id}`);
  }

  async deleteAllRequestsByContract(contractId: string | number): Promise<void> {
    try {
      // Récupérer toutes les demandes du contrat
      const response: any = await fetchWrapper.get(`${API_URL}${RequestService.ITEM_NAME}?contract.id=${contractId}`)
      const requests = <Request[]>response['member']
      
      // Supprimer chaque demande
      const deletePromises = requests.map(request => this.deleteRequest(request.id))
      await Promise.all(deletePromises)
    } catch (error) {
      console.error('Error deleting requests by contract:', error)
      throw error
    }
  }

  async acceptRequest(id: string | number): Promise<Request> {
    return await this.updateRequest(id, { requestStatus: RequestStatus.ACCEPTED });
  }

  async rejectRequest(id: string | number): Promise<Request> {
    return await this.updateRequest(id, { requestStatus: RequestStatus.REJECTED });
  }

  async getAvailableProviders(contractId: string | number): Promise<any> {
    return await fetchWrapper.get(`${API_URL}contracts/${contractId}/available-providers`);
  }

  // Yousign Signature Methods
  async sendForSignature(id: string | number): Promise<any> {
    return await fetchWrapper.post(`${API_URL}${RequestService.ITEM_NAME}/${id}/send-for-signature`, {});
  }

  async getSignatureStatus(id: string | number): Promise<any> {
    return await fetchWrapper.get(`${API_URL}${RequestService.ITEM_NAME}/${id}/signature-status`);
  }

  async downloadSignedDocument(id: string | number): Promise<Blob> {
    const response = await fetch(`${API_URL}${RequestService.ITEM_NAME}/${id}/signed-document`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${authService.getToken()}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to download signed document');
    }
    
    return await response.blob();
  }
}

export default new RequestService();