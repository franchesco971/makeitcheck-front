import fetchWrapper from './fetchWrapper';
import { API_URL } from '../config';
import Contract from '../models/Contract.';
import AbstractService from './AbstractService';
import utils from './utils';

class ContractService extends AbstractService {
  public static readonly ITEM_NAME = "contracts";

  async getContracts(term: string = "", group: string = "", property: string = "title"): Promise<Contract[]> {
    let localResponse = this.getLocalStorage(this.getItemName(ContractService.ITEM_NAME, term, group, property)) as Contract[]|null
    if (localResponse) {
      return localResponse
    }

    const response: any = await fetchWrapper.get(API_URL + ContractService.ITEM_NAME + utils.addParameters(term, group, property))
    let contracts = <Contract[]>response['hydra:member'];
    this.setLocalStorage(contracts, this.getItemName(ContractService.ITEM_NAME, term, group, property))
    return contracts
  }

  async getContrat(id: string, detail: boolean = false): Promise<Contract>{
    let term = ''
    if (detail) {
      term = 'detail/'
    }
    const response = await fetchWrapper.get<Contract>(API_URL + ContractService.ITEM_NAME + '/' + term +  id)
    return response
  }

  async getContract(id: string): Promise<Contract>{
    const response = await fetchWrapper.get<Contract>(API_URL + ContractService.ITEM_NAME + '/' + id)
    return response
  }

  async completeContract(id: string, data: {
    title: string;
    description: string;
    hourRate: number;
    dailyRate: number;
    startDate: string;
    endDate: string;
    vatRateId: number;
  }): Promise<Contract> {
    const response = await fetchWrapper.put<Contract>(
      API_URL + ContractService.ITEM_NAME + '/' + id + '/complete',
      data
    )
    return response
  }
}

export default new ContractService();