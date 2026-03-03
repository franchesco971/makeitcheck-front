import { useState, useEffect, useCallback } from 'react';
import searchService, { SearchFilters, SearchResult } from '../services/search.service';

interface UseSearchOptions {
  debounceMs?: number;
  autoSearch?: boolean;
}

export const useSearch = (initialFilters: SearchFilters = {}, options: UseSearchOptions = {}) => {
  const { debounceMs = 500, autoSearch = true } = options;

  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [results, setResults] = useState<SearchResult>({
    projects: [],
    providers: [],
    total: 0,
    page: 1,
    limit: 20,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [debounceTimeout, setDebounceTimeout] = useState<NodeJS.Timeout | null>(null);

  // Fonction de recherche
  const performSearch = useCallback(async (searchFilters: SearchFilters) => {
    // Ne pas rechercher si la requête est trop courte et qu'il n'y a pas d'événement
    if ((!searchFilters.q || searchFilters.q.length < 2) && !searchFilters.event) {
      setResults({
        projects: [],
        providers: [],
        total: 0,
        page: 1,
        limit: 20,
      });
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await searchService.search(searchFilters);
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      setResults({
        projects: [],
        providers: [],
        total: 0,
        page: 1,
        limit: 20,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  // Effet pour le debouncing de la recherche
  useEffect(() => {
    if (!autoSearch) return;

    // Annuler le timeout précédent
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }

    // Créer un nouveau timeout
    const timeout = setTimeout(() => {
      performSearch(filters);
    }, debounceMs);

    setDebounceTimeout(timeout);

    // Cleanup
    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [filters, debounceMs, autoSearch]); // Intentionnellement sans performSearch et debounceTimeout

  // Mettre à jour les filtres
  const updateFilters = useCallback((newFilters: Partial<SearchFilters>) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      // Réinitialiser la page lors d'un changement de filtre (sauf si page est explicitement définie)
      page: newFilters.page ?? 1,
    }));
  }, []);

  // Recherche manuelle
  const search = useCallback(() => {
    performSearch(filters);
  }, [filters, performSearch]);

  // Réinitialiser
  const reset = useCallback(() => {
    setFilters(initialFilters);
    setResults({
      projects: [],
      providers: [],
      total: 0,
      page: 1,
      limit: 20,
    });
    setError(null);
  }, [initialFilters]);

  return {
    filters,
    results,
    loading,
    error,
    updateFilters,
    search,
    reset,
  };
};
