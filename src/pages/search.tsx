import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import SearchResults from '../components/SearchResults';
import { useRouter } from 'next/router';

/**
 * Page de recherche globale
 * Permet de rechercher des projets et des prestataires avec filtres
 */
const SearchPage: React.FC = () => {
  const router = useRouter();
  const [searchResults, setSearchResults] = useState({
    projects: [],
    providers: [],
    total: 0,
  });

  const handleProjectClick = (project: any) => {
    // Rediriger vers la page de détail du projet
    router.push(`/projects/${project.id}`);
  };

  const handleProviderClick = (provider: any) => {
    // Rediriger vers la page de profil du prestataire
    router.push(`/providers/${provider.id}`);
  };

  return (
    <div className="search-page">
      <div className="search-page-container">
        <header className="search-header">
          <h1>Recherche</h1>
          <p>Trouvez des projets ou des prestataires</p>
        </header>

        <SearchBar
          onResultsChange={setSearchResults}
          showTypeFilter={true}
          showEventFilter={true}
        />

        <SearchResults
          results={searchResults}
          onProjectClick={handleProjectClick}
          onProviderClick={handleProviderClick}
        />
      </div>

      <style jsx>{`
        .search-page {
          min-height: 100vh;
          background-color: #f5f5f5;
          padding: 20px;
        }

        .search-page-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .search-header {
          margin-bottom: 30px;
          text-align: center;
        }

        .search-header h1 {
          font-size: 32px;
          font-weight: 700;
          color: #333;
          margin-bottom: 10px;
        }

        .search-header p {
          font-size: 16px;
          color: #666;
        }

        @media (max-width: 768px) {
          .search-page {
            padding: 15px;
          }

          .search-header h1 {
            font-size: 24px;
          }

          .search-header p {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
};

export default SearchPage;
