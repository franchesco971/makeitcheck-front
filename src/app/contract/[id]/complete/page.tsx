'use client'

import React, { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import authService from '../../../../services/auth.service'
import ContractService from '../../../../services/Contract.service'
import VatRateService from '../../../../services/VatRate.service'
import { VatRate } from '../../../../models/Contract.'
import { toast } from 'sonner'

interface ContractCompleteForm {
  title: string
  description: string
  hourRate: string
  dailyRate: string
  startDate: string
  endDate: string
  vatRateId: string
}

type RateType = 'hourly' | 'daily'

const ContractCompletePage: React.FC = () => {
  const router = useRouter()
  const params = useParams()
  const contractId = params?.id as string

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [contract, setContract] = useState<any>(null)
  const [rateType, setRateType] = useState<RateType>('hourly')
  const [vatRates, setVatRates] = useState<VatRate[]>([])
  const [formData, setFormData] = useState<ContractCompleteForm>({
    title: '',
    description: '',
    hourRate: '',
    dailyRate: '',
    startDate: '',
    endDate: '',
    vatRateId: ''
  })

  useEffect(() => {
    const loadData = async () => {
      const currentUser = authService.getCurrentUser()
      if (!currentUser) {
        router.push('/login')
        return
      }

      try {
        // Charger les taux de TVA
        const vatRatesData = await VatRateService.getVatRates()
        setVatRates(vatRatesData || [])
        
        // Trouver le taux de TVA à 20% par défaut (id: 5 d'après nos fixtures)
        const defaultVatRate = vatRatesData?.find(v => Number.parseFloat(v.rate) === 0.2)
        
        const contractData = await ContractService.getContract(contractId)
        setContract(contractData)
        
        // Déterminer le type de tarif s'il existe déjà
        if (contractData.hourRate && !contractData.dailyRate) {
          setRateType('hourly')
        } else if (contractData.dailyRate && !contractData.hourRate) {
          setRateType('daily')
        }
        
        // Pré-remplir le formulaire si des données existent
        setFormData({
          title: contractData.title || '',
          description: contractData.description || '',
          hourRate: contractData.hourRate?.toString() || '',
          dailyRate: contractData.dailyRate?.toString() || '',
          startDate: contractData.startDate ? new Date(contractData.startDate).toISOString().split('T')[0] : '',
          endDate: contractData.endDate ? new Date(contractData.endDate).toISOString().split('T')[0] : '',
          vatRateId: contractData.vatRate?.id?.toString() || defaultVatRate?.id?.toString() || ''
        })
      } catch (error) {
        console.error('Erreur lors du chargement du contrat:', error)
        toast.error('Erreur lors du chargement du contrat')
        router.push('/request/list')
      } finally {
        setLoading(false)
      }
    }

    if (contractId) {
      loadData()
    }
  }, [contractId, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleRateTypeChange = (type: RateType) => {
    setRateType(type)
    // Réinitialiser les champs de tarif non utilisés
    if (type === 'hourly') {
      setFormData(prev => ({ ...prev, dailyRate: '' }))
    } else {
      setFormData(prev => ({ ...prev, hourRate: '' }))
    }
  }

  const isFormValid = () => {
    const hasValidRate = rateType === 'hourly' 
      ? formData.hourRate !== '' && Number.parseFloat(formData.hourRate) > 0
      : formData.dailyRate !== '' && Number.parseFloat(formData.dailyRate) > 0

    return formData.title.trim() !== '' &&
           formData.description.trim() !== '' &&
           hasValidRate &&
           formData.startDate !== '' &&
           formData.endDate !== '' &&
           formData.vatRateId !== ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isFormValid()) {
      toast.error('Tous les champs sont obligatoires')
      return
    }

    // Vérifier que la date de fin est après la date de début
    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      toast.error('La date de fin doit être postérieure à la date de début')
      return
    }

    setSubmitting(true)

    try {
      await ContractService.completeContract(contractId, {
        title: formData.title,
        description: formData.description,
        hourRate: rateType === 'hourly' ? Number.parseFloat(formData.hourRate) : 0,
        dailyRate: rateType === 'daily' ? Number.parseFloat(formData.dailyRate) : 0,
        startDate: formData.startDate,
        endDate: formData.endDate,
        vatRateId: Number.parseInt(formData.vatRateId, 10)
      })

      toast.success('Contrat complété avec succès ! Le contrat est maintenant signé.')
      router.push('/request/list')
    } catch (error: any) {
      console.error('Erreur lors de la complétion du contrat:', error)
      toast.error(error.response?.data?.message || 'Erreur lors de la complétion du contrat')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark to-dark-lighter flex items-center justify-center">
        <div className="text-white text-xl">Chargement...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark to-dark-lighter">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/request/list"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Retour aux demandes</span>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Compléter le contrat</h1>
          <p className="text-gray-400">
            Remplissez tous les champs pour finaliser et signer le contrat
          </p>
        </div>

        {/* Info Card */}
        {contract && (
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-blue-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-sm text-blue-200">
                <p className="font-medium mb-1">Une fois tous les champs remplis, le contrat sera automatiquement signé.</p>
                <p className="text-blue-300/80">
                  Projet : <span className="font-medium">{contract.project?.title}</span>
                  {contract.benefit && <> • Prestation : <span className="font-medium">{contract.benefit.label}</span></>}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700/50">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
                Titre du contrat <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-dark border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                placeholder="Ex: Développement application web"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={5}
                className="w-full px-4 py-3 bg-dark border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Décrivez en détail la prestation..."
                required
              />
            </div>

            {/* Rate Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Type de tarification <span className="text-red-400">*</span>
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => handleRateTypeChange('hourly')}
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                    rateType === 'hourly'
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : 'bg-dark border border-gray-600 text-gray-400 hover:border-primary/50 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Tarif horaire</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleRateTypeChange('daily')}
                  className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all ${
                    rateType === 'daily'
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : 'bg-dark border border-gray-600 text-gray-400 hover:border-primary/50 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>Tarif journalier</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Rate Input - Conditional */}
            {rateType === 'hourly' ? (
              <div>
                <label htmlFor="hourRate" className="block text-sm font-medium text-gray-300 mb-2">
                  Taux horaire (€) <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  id="hourRate"
                  name="hourRate"
                  value={formData.hourRate}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-3 bg-dark border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                  placeholder="Ex: 50.00"
                  required
                />
              </div>
            ) : (
              <div>
                <label htmlFor="dailyRate" className="block text-sm font-medium text-gray-300 mb-2">
                  Taux journalier (€) <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  id="dailyRate"
                  name="dailyRate"
                  value={formData.dailyRate}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-3 bg-dark border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                  placeholder="Ex: 400.00"
                  required
                />
              </div>
            )}

            {/* Dates */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-gray-300 mb-2">
                  Date de début <span className="text-red-400">*</span>
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-dark border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-gray-300 mb-2">
                  Date de fin <span className="text-red-400">*</span>
                </label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  min={formData.startDate}
                  className="w-full px-4 py-3 bg-dark border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>
            </div>

            {/* VAT Rate */}
            <div>
              <label htmlFor="vatRateId" className="block text-sm font-medium text-gray-300 mb-2">
                Taux de TVA <span className="text-red-400">*</span>
              </label>
              <select
                id="vatRateId"
                name="vatRateId"
                value={formData.vatRateId}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-dark border border-gray-600 rounded-lg text-white focus:outline-none focus:border-primary transition-colors"
                required
              >
                <option value="">Sélectionnez un taux de TVA</option>
                {vatRates.map((vatRate) => (
                  <option key={vatRate.id} value={vatRate.id}>
                    {vatRate.label} ({(Number.parseFloat(vatRate.rate) * 100).toFixed(1)}%)
                  </option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4 pt-4">
              <Link
                href="/request/list"
                className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors font-medium"
              >
                Annuler
              </Link>
              <button
                type="submit"
                disabled={!isFormValid() || submitting}
                className="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/30"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Enregistrement...
                  </span>
                ) : (
                  'Valider et signer le contrat'
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContractCompletePage
