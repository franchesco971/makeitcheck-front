import React, { useState, useEffect } from 'react';
import { useSearch } from '../hooks/useSearch';
import eventService from '../services/event.service';
import MEvent from '../models/Event';

interface SearchBarProps {
  onResultsChange?: (results: any) => void;
  onResetRef?: (resetFn: () => void) => void;
  placeholder?: string;
  className?: string;
  showTypeFilter?: boolean;
  showEventFilter?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  onResultsChange,
  onResetRef,
  placeholder = 'Rechercher des projets ou prestataires...',
  className = '',
  showTypeFilter = true,
  showEventFilter = true,
}) => {
  const [events, setEvents] = useState<MEvent[]>([]);
  const { filters, results, loading, error, updateFilters, reset } = useSearch();

  // Fournir la fonction de réinitialisation au parent
  useEffect(() => {
    if (onResetRef) {
      onResetRef(reset)
    }
  }, [onResetRef, reset])

  // Charger les événements
  useEffect(() => {
    const loadEvents = async () => {
      try {
        const eventsData = await eventService.getEvents();
        setEvents(eventsData);
      } catch (err) {
        console.error('Erreur lors du chargement des événements:', err);
      }
    };
    loadEvents();
  }, []);

  // Notifier le parent des changements de résultats
  useEffect(() => {
    if (onResultsChange) {
      onResultsChange(results);
    }
  }, [results, onResultsChange]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateFilters({ q: e.target.value });
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateFilters({ type: e.target.value as 'all' | 'projects' | 'providers' });
  };

  const handleEventChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const eventId = e.target.value ? Number.parseInt(e.target.value) : undefined;
    updateFilters({ event: eventId });
  };

  return (
    <div className={`search-bar ${className}`}>
      <div className="search-bar-container">
        {/* Barre de recherche principale avec filtres intégrés (style Amazon) */}
        <div className="search-input-wrapper">
          {/* Filtre Type à gauche */}
          {showTypeFilter && (
            <select
              id="type-filter"
              value={filters.type || 'all'}
              onChange={handleTypeChange}
              className="filter-select-integrated"
            >
              <option value="all">Tout</option>
              <option value="projects">Projets</option>
              <option value="providers">Prestataires</option>
            </select>
          )}

          {/* Filtre Événement après le filtre Type */}
          {showEventFilter && (
            <select
              id="event-filter"
              value={filters.event || ''}
              onChange={handleEventChange}
              className="filter-select-integrated filter-event"
            >
              <option value="">Tous les événements</option>
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.label}
                </option>
              ))}
            </select>
          )}

          {/* Champ de recherche au centre */}
          <input
            type="text"
            value={filters.q || ''}
            onChange={handleSearchChange}
            placeholder={placeholder}
            className="search-input"
          />

          {/* Bouton de recherche à droite */}
          <button className="search-button" aria-label="Rechercher">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {loading && <span className="search-loading">⏳</span>}
        </div>

        {/* Message d'erreur */}
        {error && (
          <div className="search-error">
            ⚠️ {error}
          </div>
        )}

        {/* Compteur de résultats */}
        {!loading && results.total > 0 && (
          <div className="search-results-count">
            {results.total} résultat{results.total > 1 ? 's' : ''} trouvé{results.total > 1 ? 's' : ''}
          </div>
        )}
      </div>

      <style jsx>{`
        .search-bar {
          width: 100%;
        }

        .search-bar-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .search-input-wrapper {
          position: relative;
          width: 100%;
          display: flex;
          align-items: stretch;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
          border-radius: 8px;
          overflow: hidden;
          background: linear-gradient(135deg, rgba(26, 31, 58, 0.95) 0%, rgba(10, 14, 39, 0.95) 100%);
        }

        .filter-select-integrated {
          flex-shrink: 0;
          width: 150px;
          padding: 0 32px 0 12px;
          font-size: 13px;
          font-weight: 500;
          border: none;
          border-right: 1px solid rgba(0, 212, 255, 0.3);
          background-color: rgba(0, 0, 0, 0.2);
          color: #ffffff;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2300d4ff' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 10px center;
          cursor: pointer;
          transition: background-color 0.2s ease;
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;
        }

        .filter-select-integrated.filter-event {
          width: 180px;
        }

        .filter-select-integrated:hover {
          background-color: rgba(0, 212, 255, 0.1);
        }

        .filter-select-integrated:focus {
          outline: none;
          background-color: rgba(0, 212, 255, 0.15);
        }

        .filter-select-integrated option {
          background: #1a1f3a;
          color: #ffffff;
        }

        .search-input {
          flex: 1;
          padding: 12px 16px;
          font-size: 16px;
          border: none;
          outline: none;
          background: transparent;
          color: #ffffff;
        }

        .search-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .search-button {
          flex-shrink: 0;
          width: 50px;
          padding: 0;
          border: none;
          background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
          color: white;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .search-button:hover {
          background: linear-gradient(135deg, #00bbee 0%, #0088bb 100%);
        }

        .search-button:active {
          transform: scale(0.95);
        }

        .search-loading {
          position: absolute;
          right: 60px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 18px;
          pointer-events: none;
        }

        .search-error {
          padding: 10px 15px;
          background-color: rgba(255, 77, 77, 0.15);
          color: #ff9999;
          border: 1px solid rgba(255, 77, 77, 0.3);
          border-radius: 6px;
          font-size: 14px;
        }

        .search-results-count {
          padding: 8px 15px;
          background-color: rgba(0, 212, 255, 0.15);
          color: #00d4ff;
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .filter-select-integrated {
            width: 100px;
            font-size: 12px;
            padding: 0 26px 0 8px;
          }

          .filter-select-integrated.filter-event {
            width: 130px;
          }

          .search-input {
            font-size: 14px;
            padding: 10px 12px;
          }

          .search-button {
            width: 45px;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchBar;
