import React from 'react';
import Link from 'next/link';

interface SearchResultsProps {
  results: {
    projects: any[];
    providers: any[];
    total: number;
  };
  onProjectClick?: (project: any) => void;
  onProviderClick?: (provider: any) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  onProjectClick,
  onProviderClick,
}) => {
  if (results.total === 0) {
    return (
      <div className="search-results-empty">
        <p>Aucun résultat trouvé</p>
      </div>
    );
  }

  return (
    <div className="search-results">
      {/* Projets */}
      {results.projects.length > 0 && (
        <>
          {results.projects.map((project) => (
            <Link
              key={project.id}
              href={`/project/${project.id}`}
              className="result-item project-item"
              onClick={() => onProjectClick?.(project)}
            >
              <div className="result-icon">📄</div>
              <div className="result-content">
                <span className="result-name">{project.title}</span>
                {project.event && (
                  <span className="result-badge event-badge">
                    {project.event.label}
                  </span>
                )}
                {project.applicant && (
                  <span className="result-info">
                    👤 {project.applicant.firstName} {project.applicant.lastName}
                  </span>
                )}
                {project.startDate && (
                  <span className="result-info">
                    📅 {new Date(project.startDate).toLocaleDateString('fr-FR')}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </>
      )}

      {/* Prestataires */}
      {results.providers.length > 0 && (
        <>
          {results.providers.map((provider) => (
            <Link
              key={provider.id}
              href={`/profil/${provider.id}`}
              className="result-item provider-item"
              onClick={() => onProviderClick?.(provider)}
            >
              <div className="result-icon">👤</div>
              <div className="result-content">
                <span className="result-name">
                  {provider.firstName} {provider.lastName}
                </span>
                <span className="result-badge provider-badge">
                  Prestataire
                </span>
                {provider.email && (
                  <span className="result-info">
                    ✉️ {provider.email}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </>
      )}

      <style jsx>{`
        .search-results {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .search-results-empty {
          padding: 20px;
          text-align: center;
          color: rgba(255, 255, 255, 0.5);
          font-size: 14px;
        }

        .result-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.05);
          border: none;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          transition: all 0.2s ease;
          width: 100%;
          text-align: left;
          text-decoration: none;
          color: inherit;
        }

        .result-item:hover {
          background: rgba(0, 212, 255, 0.1);
          border-color: rgba(0, 212, 255, 0.3);
          text-decoration: none;
        }

        .result-item:first-child {
          border-top-left-radius: 8px;
          border-top-right-radius: 8px;
        }

        .result-item:last-child {
          border-bottom-left-radius: 8px;
          border-bottom-right-radius: 8px;
          border-bottom: none;
        }

        .result-icon {
          font-size: 18px;
          flex-shrink: 0;
          pointer-events: none;
        }

        .result-content {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
          overflow: hidden;
          flex-wrap: wrap;
          pointer-events: none;
        }

        .result-name {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 200px;
          pointer-events: none;
        }

        .result-badge {
          padding: 3px 10px;
          border-radius: 10px;
          font-size: 11px;
          font-weight: 500;
          white-space: nowrap;
          flex-shrink: 0;
          pointer-events: none;
        }

        .event-badge {
          background-color: rgba(0, 212, 255, 0.2);
          color: #00d4ff;
          border: 1px solid rgba(0, 212, 255, 0.3);
        }

        .provider-badge {
          background-color: rgba(147, 51, 234, 0.2);
          color: #a78bfa;
          border: 1px solid rgba(147, 51, 234, 0.3);
        }

        .result-info {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .result-item {
            padding: 10px 12px;
          }

          .result-content {
            gap: 8px;
          }

          .result-name {
            max-width: 150px;
            font-size: 13px;
          }

          .result-info {
            font-size: 11px;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchResults;
