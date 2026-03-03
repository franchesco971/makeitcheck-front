import { renderHook, act, waitFor } from '@testing-library/react';
import { useSearch } from '../hooks/useSearch';
import searchService from '../services/search.service';

// Mock du service de recherche
jest.mock('../services/search.service');

describe('useSearch Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('devrait initialiser avec des résultats vides', () => {
    const { result } = renderHook(() => useSearch());

    expect(result.current.results).toEqual({
      projects: [],
      providers: [],
      total: 0,
      page: 1,
      limit: 20,
    });
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('devrait mettre à jour les filtres', () => {
    const { result } = renderHook(() => useSearch());

    act(() => {
      result.current.updateFilters({ q: 'test' });
    });

    expect(result.current.filters.q).toBe('test');
  });

  it('devrait rechercher avec debouncing', async () => {
    const mockResults = {
      projects: [{ id: 1, title: 'Test Project' }],
      providers: [],
      total: 1,
      page: 1,
      limit: 20,
    };

    (searchService.search as jest.Mock).mockResolvedValue(mockResults);

    const { result } = renderHook(() => useSearch({}, { debounceMs: 100 }));

    act(() => {
      result.current.updateFilters({ q: 'test' });
    });

    // Le loading devrait être false immédiatement (debouncing)
    expect(result.current.loading).toBe(false);

    // Attendre que le debouncing se termine et la recherche s'exécute
    await waitFor(() => {
      expect(searchService.search).toHaveBeenCalledWith(
        expect.objectContaining({ q: 'test' })
      );
    }, { timeout: 200 });

    // Vérifier les résultats
    await waitFor(() => {
      expect(result.current.results.projects).toHaveLength(1);
      expect(result.current.results.projects[0].title).toBe('Test Project');
    });
  });

  it('ne devrait pas rechercher avec moins de 2 caractères', async () => {
    const { result } = renderHook(() => useSearch());

    act(() => {
      result.current.updateFilters({ q: 'a' });
    });

    await waitFor(() => {
      expect(searchService.search).not.toHaveBeenCalled();
    });
  });

  it('devrait gérer les erreurs', async () => {
    const errorMessage = 'Erreur de recherche';
    (searchService.search as jest.Mock).mockRejectedValue(new Error(errorMessage));

    const { result } = renderHook(() => useSearch());

    act(() => {
      result.current.updateFilters({ q: 'test', event: 1 });
    });

    await waitFor(() => {
      expect(result.current.error).toBe(errorMessage);
      expect(result.current.loading).toBe(false);
    });
  });

  it('devrait réinitialiser les résultats', () => {
    const { result } = renderHook(() => useSearch({ q: 'initial' }));

    act(() => {
      result.current.updateFilters({ q: 'changed' });
    });

    expect(result.current.filters.q).toBe('changed');

    act(() => {
      result.current.reset();
    });

    expect(result.current.filters.q).toBe('initial');
    expect(result.current.results.total).toBe(0);
  });

  it('devrait rechercher manuellement avec autoSearch désactivé', async () => {
    const mockResults = {
      projects: [{ id: 1, title: 'Manual Test' }],
      providers: [],
      total: 1,
      page: 1,
      limit: 20,
    };

    (searchService.search as jest.Mock).mockResolvedValue(mockResults);

    const { result } = renderHook(() => 
      useSearch({ q: 'test', event: 1 }, { autoSearch: false })
    );

    // La recherche ne devrait pas être déclenchée automatiquement
    expect(searchService.search).not.toHaveBeenCalled();

    // Recherche manuelle
    act(() => {
      result.current.search();
    });

    await waitFor(() => {
      expect(searchService.search).toHaveBeenCalledWith(
        expect.objectContaining({ q: 'test', event: 1 })
      );
    });
  });

  it('devrait paginer correctement', () => {
    const { result } = renderHook(() => useSearch());

    act(() => {
      result.current.updateFilters({ q: 'test', page: 2 });
    });

    expect(result.current.filters.page).toBe(2);
  });

  it('devrait filtrer par type', () => {
    const { result } = renderHook(() => useSearch());

    act(() => {
      result.current.updateFilters({ type: 'projects' });
    });

    expect(result.current.filters.type).toBe('projects');
  });

  it('devrait filtrer par événement', () => {
    const { result } = renderHook(() => useSearch());

    act(() => {
      result.current.updateFilters({ event: 5 });
    });

    expect(result.current.filters.event).toBe(5);
  });
});

/**
 * Pour exécuter ces tests :
 * 
 * 1. Installer les dépendances de test :
 *    npm install --save-dev @testing-library/react @testing-library/react-hooks jest
 * 
 * 2. Lancer les tests :
 *    npm test
 * 
 * 3. Avec coverage :
 *    npm test -- --coverage
 */
