// Enum pour les statuts de demande (Request)
export enum RequestStatus {
  PENDING = 0,
  SUBMITTED = 1,
  ACCEPTED = 2,
  REJECTED = 3,
  CONFIRMED = 4,
  PENDING_SIGNATURE = 5,
  SIGNED = 6,
}

export const getRequestStatusLabel = (status: number): string => {
  switch (status) {
    case RequestStatus.PENDING: return 'En attente'
    case RequestStatus.SUBMITTED: return 'Soumise'
    case RequestStatus.ACCEPTED: return 'Acceptée'
    case RequestStatus.REJECTED: return 'Rejetée'
    case RequestStatus.CONFIRMED: return 'Confirmée'
    case RequestStatus.PENDING_SIGNATURE: return 'En attente de signature'
    case RequestStatus.SIGNED: return 'Signée'
    default: return 'Inconnu'
  }
}

export const getRequestStatusColor = (status: number): string => {
  switch (status) {
    case RequestStatus.PENDING: return 'pending'
    case RequestStatus.SUBMITTED: return 'pending'
    case RequestStatus.ACCEPTED: return 'accepted'
    case RequestStatus.REJECTED: return 'rejected'
    case RequestStatus.CONFIRMED: return 'accepted'
    case RequestStatus.PENDING_SIGNATURE: return 'warning'
    case RequestStatus.SIGNED: return 'success'
    default: return 'default'
  }
}

// Pour compatibilité avec les classes Tailwind (ancienne version)
export const getRequestStatusColorTailwind = (status: number): string => {
  switch (status) {
    case RequestStatus.SUBMITTED: return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    case RequestStatus.ACCEPTED: return 'bg-green-500/20 text-green-400 border-green-500/30'
    case RequestStatus.REJECTED: return 'bg-red-500/20 text-red-400 border-red-500/30'
    case RequestStatus.CONFIRMED: return 'bg-purple-500/20 text-purple-400 border-purple-500/30'
    case RequestStatus.PENDING_SIGNATURE: return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
    case RequestStatus.SIGNED: return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
    default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }
}
