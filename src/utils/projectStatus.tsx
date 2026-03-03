// Enum des statuts de projet (correspond à back/src/Enum/ProjectStatus.php)
export enum ProjectStatus {
  DRAFT = 1,
  VALIDATE = 2,
  PENDING = 3,
  CANCEL = 4,
  DONE = 5,
}

// Labels en français pour chaque statut
export const ProjectStatusLabels: Record<ProjectStatus, string> = {
  [ProjectStatus.DRAFT]: 'Brouillon',
  [ProjectStatus.VALIDATE]: 'Validé',
  [ProjectStatus.PENDING]: 'En attente',
  [ProjectStatus.CANCEL]: 'Annulé',
  [ProjectStatus.DONE]: 'Terminé',
}

// Couleurs de badge pour chaque statut (Tailwind CSS)
export const ProjectStatusColors: Record<ProjectStatus, string> = {
  [ProjectStatus.DRAFT]: 'gray',
  [ProjectStatus.VALIDATE]: 'green',
  [ProjectStatus.PENDING]: 'yellow',
  [ProjectStatus.CANCEL]: 'red',
  [ProjectStatus.DONE]: 'blue',
}

// Classes CSS complètes pour les badges
export const ProjectStatusBadgeClasses: Record<ProjectStatus, string> = {
  [ProjectStatus.DRAFT]: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
  [ProjectStatus.VALIDATE]: 'bg-green-500/10 text-green-400 border-green-500/20',
  [ProjectStatus.PENDING]: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  [ProjectStatus.CANCEL]: 'bg-red-500/10 text-red-400 border-red-500/20',
  [ProjectStatus.DONE]: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
}

// Helper pour obtenir le label d'un statut
export const getProjectStatusLabel = (status: number): string => {
  switch (status) {
    case ProjectStatus.DRAFT: return 'Brouillon'
    case ProjectStatus.VALIDATE: return 'Validé'
    case ProjectStatus.PENDING: return 'En attente'
    case ProjectStatus.CANCEL: return 'Annulé'
    case ProjectStatus.DONE: return 'Terminé'
    default: return 'Inconnu'
  }
}

// Helper pour obtenir la couleur d'un statut
export const getProjectStatusColor = (status: number): string => {
  switch (status) {
    case ProjectStatus.DRAFT: return 'bg-gray-500/20 text-gray-300 border-gray-500/30'
    case ProjectStatus.VALIDATE: return 'bg-green-500/20 text-green-300 border-green-500/30'
    case ProjectStatus.PENDING: return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
    case ProjectStatus.CANCEL: return 'bg-red-500/20 text-red-300 border-red-500/30'
    case ProjectStatus.DONE: return 'bg-blue-500/20 text-blue-300 border-blue-500/30'
    default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30'
  }
}

// Helper pour obtenir les classes CSS d'un badge de statut
export const getProjectStatusBadgeClasses = (status: number): string => {
  return ProjectStatusBadgeClasses[status as ProjectStatus] || ProjectStatusBadgeClasses[ProjectStatus.DRAFT]
}

// Composant Badge de statut (exemple)
export const ProjectStatusBadge = ({ status }: { status: number }) => {
  const label = getProjectStatusLabel(status)
  const classes = getProjectStatusBadgeClasses(status)
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${classes}`}>
      {label}
    </span>
  )
}
