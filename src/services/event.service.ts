import fetchWrapper from './fetchWrapper';
import { API_URL } from '../config';
import MEvent from '../models/Event'

class EventService {
  public static readonly ITEM_NAME = "events";

  async getEvents(): Promise<MEvent[]> {
    let localResponse = this.getLocalEvents()
    if (localResponse) {
      return localResponse
    }

    const response: any = await fetchWrapper.get(API_URL + EventService.ITEM_NAME)
    let events = <MEvent[]>response['member'];
    this.setEvents(events)
    return events
  }

  setEvents(events: MEvent[]) {
    localStorage.setItem(EventService.ITEM_NAME, JSON.stringify(events))
  }

  getLocalEvents() : MEvent[] | null {
    return JSON.parse(localStorage.getItem(EventService.ITEM_NAME) || 'null')
  }
}

export default new EventService();