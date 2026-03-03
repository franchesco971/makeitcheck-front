'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import authService from '@/services/auth.service'
import RequestService from '@/services/Request.service'
import { toast } from 'sonner'
import ProviderDetailsModal from './components/ProviderDetailsModal'
import { RequestStatus } from '@/utils/requestStatus'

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
  hasExistingRequest: boolean
  availabilityStatus: string
}

interface ContractData {
  id: number
  status: number
  benefit: {
    id: number
    label: string
  }
}

interface ProjectData {
  id: number
  title: string
  startDate: string
  endDate: string
}

interface ProviderData {
  contract: ContractData
  project: ProjectData
  providers: Provider[]
  totalProviders: number
  availableCount: number
}

const CreateRequestPage: React.FC = () => {
  const router = useRouter()
  const params = useParams()
  const contractId = params?.id as string
  
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [data, setData] = useState<ProviderData | null>(null)
  const [selectedProviderId, setSelectedProviderId] = useState<number | null>(null)
  const [selectedProviderForDetails, setSelectedProviderForDetails] = useState<Provider | null>(null)
  const [showProviderModal, setShowProviderModal] = useState(false)

  useEffect(() => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) {
      router.push('/login')
      return
    }

    loadProviders()
  }, [contractId, router])

  const loadProviders = async () => {
    try {
      setLoading(true)
      const response = await RequestService.getAvailableProviders(contractId)
      
      // Filtrer le prestataire qui correspond à l'utilisateur connecté
      const currentUser = authService.getCurrentUser()
      if (currentUser && currentUser.id) {
        response.providers = response.providers.filter(
          (provider: Provider) => provider.id !== currentUser.id
        )
        response.totalProviders = response.providers.length
        response.availableCount = response.providers.filter(
          (provider: Provider) => provider.isAvailable && !provider.hasExistingRequest
        ).length
      }
      
      setData(response)
    } catch (error) {
      console.error('Erreur lors du chargement des providers:', error)
      toast.error('Erreur lors du chargement des providers disponibles')
      router.back()
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedProviderId) {
      toast.error('Veuillez sélectionner un prestataire')
      return
    }

    setSubmitting(true)

    try {
      const requestData = {
        contract: `/api/contracts/${contractId}`,
        provider: `/api/users/${selectedProviderId}`,
        requestStatus: RequestStatus.SUBMITTED
      }

      await RequestService.postRequest(requestData)
      toast.success('Demande envoyée avec succès !')
      router.back()
    } catch (error) {
      console.error('Erreur lors de la création de la demande:', error)
      toast.error('Erreur lors de la création de la demande')
    } finally {
      setSubmitting(false)
    }
  }

  const formatDate = (dateString: string | undefined): string => {
    if (!dateString) return 'Non définie'
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-FR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const openProviderDetails = (provider: Provider) => {
    setSelectedProviderForDetails(provider)
    setShowProviderModal(true)
  }

  const closeProviderModal = () => {
    setShowProviderModal(false)
    setSelectedProviderForDetails(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark to-dark-lighter py-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!data) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark to-dark-lighter py-8">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Retour</span>
          </button>

          <h1 className="text-4xl font-bold text-white mb-2">Créer une demande</h1>
          <p className="text-gray-400">Sélectionnez un prestataire pour la prestation "{data.contract.benefit.label}"</p>
        </div>

        {/* Project Info */}
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 mb-6">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Informations du projet
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Projet</p>
              <p className="text-white font-semibold">{data.project.title}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Date de début</p>
              <p className="text-white font-semibold">{formatDate(data.project.startDate)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Date de fin</p>
              <p className="text-white font-semibold">{formatDate(data.project.endDate)}</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-lg">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{data.totalProviders}</p>
                <p className="text-sm text-gray-400">Prestataires</p>
              </div>
            </div>
          </div>

          <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{data.availableCount}</p>
                <p className="text-sm text-gray-400">Disponibles</p>
              </div>
            </div>
          </div>

          <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-500/10 rounded-lg">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{data.totalProviders - data.availableCount}</p>
                <p className="text-sm text-gray-400">Non disponibles</p>
              </div>
            </div>
          </div>
        </div>

        {/* Providers List */}
        <form onSubmit={handleSubmit}>
          <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 mb-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Prestataires disponibles
            </h2>

            {data.providers.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <p className="text-gray-400 text-lg">Aucun prestataire ne propose cette prestation</p>
              </div>
            ) : (
              <div className="space-y-3">
                {data.providers.map((provider) => (
                  <div
                    key={provider.id}
                    onClick={() => !provider.hasExistingRequest && setSelectedProviderId(provider.id)}
                    className={`p-5 rounded-xl border-2 transition-all ${
                      provider.hasExistingRequest
                        ? 'border-gray-700/30 bg-dark/20 cursor-not-allowed opacity-60'
                        : selectedProviderId === provider.id
                        ? 'border-primary bg-primary/5 cursor-pointer'
                        : 'border-gray-700/50 bg-dark/30 hover:border-gray-600 hover:bg-dark/50 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Selection indicator */}
                      <div className="flex-shrink-0 mt-1">
                        {!provider.hasExistingRequest && (
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            selectedProviderId === provider.id
                              ? 'border-primary bg-primary'
                              : 'border-gray-600'
                          }`}>
                            {selectedProviderId === provider.id && (
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Provider info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 
                              className="text-lg font-bold text-white mb-1 hover:text-primary cursor-pointer transition-colors inline-flex items-center gap-2"
                              onClick={(e) => {
                                e.stopPropagation()
                                openProviderDetails(provider)
                              }}
                            >
                              {provider.firstName} {provider.lastName}
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </h3>
                            {provider.job && (
                              <p className="text-sm text-gray-400">{provider.job.label}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {provider.hasExistingRequest ? (
                              <span className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1.5">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                                Demande envoyée
                              </span>
                            ) : provider.isAvailable ? (
                              <span className="px-3 py-1 text-xs rounded-full bg-green-500/20 text-green-300 border border-green-500/30 flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                                Disponible
                              </span>
                            ) : (
                              <span className="px-3 py-1 text-xs rounded-full bg-red-500/20 text-red-300 border border-red-500/30 flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                Non disponible
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Email</p>
                            <p className="text-sm text-gray-300">{provider.email}</p>
                          </div>
                          {provider.phoneNumber && (
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Téléphone</p>
                              <p className="text-sm text-gray-300">{provider.phoneNumber}</p>
                            </div>
                          )}
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Tarifs</p>
                            <div className="flex gap-3 text-sm">
                              <span className="text-gray-300">
                                <span className="font-semibold text-white">{provider.rate.hourRate}€</span>/h
                              </span>
                              <span className="text-gray-500">•</span>
                              <span className="text-gray-300">
                                <span className="font-semibold text-white">{provider.rate.dayRate}€</span>/j
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 bg-dark-lighter border border-gray-600 text-gray-300 rounded-lg hover:border-gray-500 transition-all font-semibold"
              disabled={submitting}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              disabled={!selectedProviderId || submitting || data.providers.length === 0}
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  <span>Envoi en cours...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Envoyer la demande</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Modal de détails du prestataire */}
        {selectedProviderForDetails && (
          <ProviderDetailsModal
            provider={selectedProviderForDetails}
            isOpen={showProviderModal}
            onClose={closeProviderModal}
            onSelect={setSelectedProviderId}
          />
        )}
      </div>
    </div>
  )
}

export default CreateRequestPage
