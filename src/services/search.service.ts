import { API_URL } from '../config';
import authHeader from './auth-header';

export interface SearchFilters {
  q?: string;
  event?: number;
  type?: 'all' | 'projects' | 'providers';
  page?: number;
  limit?: number;
}

export interface SearchResult {
  projects: any[];
  providers: any[];
  total: number;
  page: number;
  limit: number;
  pages?: number;
}

export interface SearchSuggestion {
  type: 'project' | 'provider';
  id: number;
  label: string;
  subtitle?: string;
}

class SearchService {
  /**
   * Recherche de projets et prestataires
   */
  async search(filters: SearchFilters): Promise<SearchResult> {
    const params = new URLSearchParams();
    
    if (filters.q) params.append('q', filters.q);
    if (filters.event) params.append('event', filters.event.toString());
    if (filters.type) params.append('type', filters.type);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    const token = authHeader();
    if (token) {
      headers['Authorization'] = token;
    }

    const response = await fetch(`${API_URL}search?${params.toString()}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la recherche');
    }

    return response.json();
  }

  /**
   * Suggestions pour l'autocomplétion
   */
  async getSuggestions(query: string): Promise<SearchSuggestion[]> {
    const params = new URLSearchParams({ q: query });

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    const token = authHeader();
    if (token) {
      headers['Authorization'] = token;
    }

    const response = await fetch(`${API_URL}search/suggestions?${params.toString()}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des suggestions');
    }

    return response.json();
  }
}

export default new SearchService();
