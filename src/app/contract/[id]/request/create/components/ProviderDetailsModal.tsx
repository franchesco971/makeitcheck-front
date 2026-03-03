import React from 'react'

interface Provider {
  id: number
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  job: {
    id: number
    label: string
  } | null
  rate: {
    id: number
    hourRate: number
    dayRate: number
  }
  isAvailable: boolean
  availabilityStatus: string
}

interface ProviderDetailsModalProps {
  provider: Provider
  isOpen: boolean
  onClose: () => void
  onSelect: (providerId: number) => void
}

const ProviderDetailsModal: React.FC<ProviderDetailsModalProps> = ({
  provider,
  isOpen,
  onClose,
  onSelect
}) => {
  if (!isOpen) return null

  const handleSelect = () => {
    onSelect(provider.id)
    onClose()
  }

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-dark-lighter rounded-2xl border border-gray-700/50 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-dark-lighter/95 backdrop-blur-sm border-b border-gray-700/50 p-6 flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-2">
              {provider.firstName} {provider.lastName}
            </h2>
            {provider.job && (
              <p className="text-gray-400 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {provider.job.label}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 ml-4 p-2 hover:bg-gray-700/30 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Statut de disponibilité */}
          <div className="bg-dark/50 rounded-xl p-4 border border-gray-700/30">
            <div className="flex items-center gap-3">
              {provider.isAvailable ? (
                <>
                  <div className="p-3 bg-green-500/10 rounded-lg">
                    <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-semibold text-green-400">Disponible</p>
                    <p className="text-sm text-gray-400">Pour les dates du projet</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-3 bg-red-500/10 rounded-lg">
                    <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-semibold text-red-400">Non disponible</p>
                    <p className="text-sm text-gray-400">Pour les dates du projet</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Coordonnées */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Coordonnées
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-dark/50 rounded-lg p-4 border border-gray-700/30">
                <p className="text-xs text-gray-500 mb-1">Email</p>
                <a 
                  href={`mailto:${provider.email}`}
                  className="text-primary hover:text-primary-dark transition-colors font-medium flex items-center gap-2"
                >
                  {provider.email}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
              {provider.phoneNumber && (
                <div className="bg-dark/50 rounded-lg p-4 border border-gray-700/30">
                  <p className="text-xs text-gray-500 mb-1">Téléphone</p>
                  <a 
                    href={`tel:${provider.phoneNumber}`}
                    className="text-primary hover:text-primary-dark transition-colors font-medium flex items-center gap-2"
                  >
                    {provider.phoneNumber}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Tarifs */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Tarifs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-6 border border-primary/20">
                <p className="text-sm text-gray-400 mb-2">Tarif horaire</p>
                <p className="text-3xl font-bold text-white">
                  {provider.rate.hourRate}€
                  <span className="text-lg text-gray-400 font-normal">/h</span>
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-6 border border-primary/20">
                <p className="text-sm text-gray-400 mb-2">Tarif journalier</p>
                <p className="text-3xl font-bold text-white">
                  {provider.rate.dayRate}€
                  <span className="text-lg text-gray-400 font-normal">/jour</span>
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-700/50">
            <button
              onClick={handleSelect}
              className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all font-semibold flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Sélectionner ce prestataire
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-dark border border-gray-600 text-gray-300 rounded-lg hover:border-gray-500 transition-all font-semibold"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProviderDetailsModal
