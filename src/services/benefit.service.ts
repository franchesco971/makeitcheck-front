import fetchWrapper from './fetchWrapper';
import { API_URL } from '../config';
import Benefit from '../models/Benefit';
import utils from './utils';

class BenefitService {
  public static readonly ITEM_NAME = "benefits";

  async getBenefits(): Promise<Benefit[]> {
    let localResponse = this.getLocalBenefits()
    if (localResponse) {
      return localResponse
    }

    const response: any = await fetchWrapper.get(API_URL + BenefitService.ITEM_NAME)
    let benefits = <Benefit[]>response['member'];
    this.setBenefits(benefits)
    return benefits
  }

  setBenefits(benefits: Benefit[]) {
    localStorage.setItem(BenefitService.ITEM_NAME, JSON.stringify(benefits))
  }

  getLocalBenefits() : Benefit[] | null {
    return JSON.parse(localStorage.getItem(BenefitService.ITEM_NAME) || 'null')
  }

  getBenefitIris(benefits: Benefit[]): string[] {
    return benefits.map((benefit) => {
        return utils.getColApiRessourceName('benefit', benefit.id)
    })
  }
}

export default new BenefitService();