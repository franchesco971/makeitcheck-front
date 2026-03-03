import React from 'react'
import Benefit from '@/models/Benefit'

interface StepThreeProps {
  benefits: Benefit[]
  selectedBenefits: Benefit[]
  onAddBenefit: (benefit: Benefit) => void
  onRemoveBenefit: (benefitId: string) => void
  error?: string
}

const StepThree: React.FC<StepThreeProps> = ({
  benefits,
  selectedBenefits,
  onAddBenefit,
  onRemoveBenefit,
  error,
}) => {
  const availableBenefits = benefits.filter(
    b => !selectedBenefits.some(fb => fb.id === b.id)
  )

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Prestations <span className="text-red-500">*</span>
        </h2>
        <p className="text-gray-400 mb-4">Sélectionnez au moins une prestation pour ce projet</p>
        
        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-sm text-red-400">{error}</p>
          </div>
        )}

        {/* Selected Benefits */}
        {selectedBenefits.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-300 mb-3">
              Prestations sélectionnées ({selectedBenefits.length})
            </h3>
            <div className="space-y-2">
              {selectedBenefits.map((benefit) => (
                <div
                  key={benefit.id}
                  className="flex items-center justify-between p-3 bg-primary/10 border border-primary/30 rounded-lg"
                >
                  <span className="text-white font-medium">{benefit.label}</span>
                  <button
                    type="button"
                    onClick={() => onRemoveBenefit(benefit.id || '')}
                    className="p-1 hover:bg-red-500/20 rounded transition-colors text-red-400"
                    aria-label={`Retirer ${benefit.label}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Available Benefits */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Prestations disponibles</h3>
          {availableBenefits.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {availableBenefits.map((benefit) => (
                <button
                  key={benefit.id}
                  type="button"
                  onClick={() => onAddBenefit(benefit)}
                  className="flex items-center justify-between p-3 bg-dark/30 border border-gray-600 rounded-lg hover:border-primary hover:bg-primary/5 transition-all text-left group"
                >
                  <span className="text-gray-300 group-hover:text-white transition-colors">
                    {benefit.label}
                  </span>
                  <svg
                    className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-4">
              Toutes les prestations ont été sélectionnées
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default StepThree
