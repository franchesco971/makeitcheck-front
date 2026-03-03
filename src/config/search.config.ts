/**
 * Configuration personnalisable du système de recherche
 * Copiez ce fichier et adaptez-le à vos besoins
 */

export const searchConfig = {
  // Configuration du debouncing (en millisecondes)
  debounceDelay: 500,

  // Nombre minimum de caractères avant de lancer une recherche
  minSearchLength: 2,

  // Nombre de résultats par page
  defaultPageSize: 20,
  maxPageSize: 50,

  // Activer/désactiver les fonctionnalités
  features: {
    typeFilter: true,        // Filtre par type (projets/prestataires)
    eventFilter: true,       // Filtre par événement
    pagination: true,        // Pagination des résultats
    suggestions: true,       // Suggestions d'autocomplétion
    resultCounter: true,     // Afficher le nombre de résultats
  },

  // Messages personnalisables
  messages: {
    placeholder: 'Rechercher des projets ou prestataires...',
    noResults: 'Aucun résultat trouvé',
    minLengthWarning: 'Veuillez saisir au moins 2 caractères',
    loading: 'Recherche en cours...',
    error: 'Une erreur est survenue lors de la recherche',
  },

  // Labels des filtres
  labels: {
    typeFilter: 'Type :',
    eventFilter: 'Événement :',
    allTypes: 'Tout',
    projects: 'Projets',
    providers: 'Prestataires',
    allEvents: 'Tous les événements',
  },

  // Configuration des résultats
  results: {
    // Longueur maximale de la description à afficher
    descriptionMaxLength: 150,
    
    // Format de date
    dateFormat: 'fr-FR',
    
    // Afficher les métadonnées
    showProjectMeta: true,
    showProviderMeta: true,
    
    // Ordre de tri
    projectsSortBy: 'startDate', // 'startDate', 'title', 'createdAt'
    providersSortBy: 'name',     // 'name', 'email', 'createdAt'
  },

  // Routes de navigation
  routes: {
    projectDetail: (id: number) => `/projects/${id}`,
    providerProfile: (id: number) => `/providers/${id}`,
    searchPage: '/search',
  },

  // Styles personnalisables (classes CSS)
  styles: {
    searchBarContainer: 'custom-search-bar',
    resultsContainer: 'custom-results',
    loadingIndicator: 'custom-loading',
    errorMessage: 'custom-error',
  },

  // Performance
  performance: {
    // Activer le cache côté client
    enableClientCache: true,
    
    // Durée du cache (en secondes)
    cacheDuration: 300, // 5 minutes
    
    // Limite de requêtes simultanées
    maxConcurrentRequests: 3,
  },

  // Développement et debug
  debug: {
    // Afficher les logs dans la console
    enableLogs: process.env.NODE_ENV === 'development',
    
    // Afficher les temps de réponse
    showResponseTime: process.env.NODE_ENV === 'development',
  },
};

/**
 * Exemple d'utilisation :
 * 
 * import { searchConfig } from './config/search.config';
 * 
 * <SearchBar
 *   placeholder={searchConfig.messages.placeholder}
 *   showTypeFilter={searchConfig.features.typeFilter}
 *   showEventFilter={searchConfig.features.eventFilter}
 * />
 * 
 * const { results } = useSearch({}, { 
 *   debounceMs: searchConfig.debounceDelay 
 * });
 */

export default searchConfig;
