import fetchWrapper from './fetchWrapper';
import { API_URL } from '../config';
import Job from '../models/Job';

class JobService {
  public static readonly ITEM_NAME = "jobs";

  async getJobs() {
    let localResponse = this.getLocalJobs()
    if (localResponse) {
      return localResponse
    }

    const response: any = await fetchWrapper.get(API_URL + JobService.ITEM_NAME)
    let jobs = response['member']
    this.setJobs(jobs)
    return jobs
  }

  setJobs(jobs: Job[]) {
    localStorage.setItem(JobService.ITEM_NAME, JSON.stringify(jobs))
  }

  getLocalJobs() : Job[] | null {
    const stored = localStorage.getItem(JobService.ITEM_NAME);
    if (!stored || stored === 'undefined' || stored === 'null') {
      return null;
    }
    try {
      return JSON.parse(stored);
    } catch (error) {
      console.error('Erreur lors du parsing des jobs locaux:', error);
      return null;
    }
  }
}

export default new JobService();