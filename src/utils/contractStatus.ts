// Enum pour les statuts de contrat (doit correspondre au backend)
export enum ContractStatus {
  SIGNED = 1,
  UNSIGNED = 2,
  PENDING = 3,
}

export const getContractStatusLabel = (status: number): string => {
  switch (status) {
    case ContractStatus.SIGNED: return 'Signé'
    case ContractStatus.UNSIGNED: return 'Non signé'
    case ContractStatus.PENDING: return 'En attente'
    default: return 'Inconnu'
  }
}

export const getContractStatusColor = (status: number): string => {
  switch (status) {
    case ContractStatus.SIGNED: return 'bg-green-500/20 text-green-300 border-green-500/30'
    case ContractStatus.UNSIGNED: return 'bg-gray-500/20 text-gray-300 border-gray-500/30'
    case ContractStatus.PENDING: return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
    default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30'
  }
}
