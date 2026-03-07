'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import authService from '../../../services/auth.service'
import RequestService from '../../../services/Request.service'
import Request from '@/models/Request'
import { toast } from 'sonner'
import { RequestStatus, getRequestStatusLabel, getRequestStatusColor } from '@/utils/requestStatus'
import SignatureActions from '@/components/SignatureActions'

const RequestListPage: React.FC = () => {
  const router = useRouter()
  const [requests, setRequests] = useState<Request[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'submitted' | 'accepted' | 'rejected'>('all')
  const [currentUserId, setCurrentUserId] = useState<number | null>(null)

  const loadRequests = async () => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) {
      router.push('/login')
      return
    }

    setCurrentUserId(currentUser.id)

    try {
      const requestsData = await RequestService.getMyRequestsAsList()
      setRequests(requestsData)
    } catch (error) {
      console.error('Erreur lors du chargement des demandes:', error)
      toast.error('Erreur lors du chargement des demandes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRequests()
  }, [router])

  const handleAcceptRequest = async (requestId: string) => {
    try {
      const updatedRequest = await RequestService.acceptRequest(requestId)
      setRequests(requests.map(r => r.id === requestId ? updatedRequest : r))
      toast.success('Demande acceptée avec succès')
    } catch (error) {
      console.error('Erreur lors de l\'acceptation de la demande:', error)
      toast.error('Erreur lors de l\'acceptation de la demande')
    }
  }

  const handleRejectRequest = async (requestId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir refuser cette demande ?')) {
      return
    }

    try {
      const updatedRequest = await RequestService.rejectRequest(requestId)
      setRequests(requests.map(r => r.id === requestId ? updatedRequest : r))
      toast.success('Demande refusée')
    } catch (error) {
      console.error('Erreur lors du refus de la demande:', error)
      toast.error('Erreur lors du refus de la demande')
    }
  }

  const isProvider = (request: Request): boolean => {
    console.log('Current User ID:', currentUserId, request.provider)
    if (!currentUserId || !request.provider || typeof request.provider !== 'object') {
      return false
    }
    return request.provider.id === currentUserId
  }

  const getStatusBadge = (status: number) => {
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getRequestStatusColor(status)}`}>
        {getRequestStatusLabel(status)}
      </span>
    )
  }

  const getStatusIcon = (status: number) => {
    switch (status) {
      case RequestStatus.SUBMITTED:
        return (
          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case RequestStatus.ACCEPTED:
        return (
          <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case RequestStatus.REJECTED:
        return (
          <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case RequestStatus.PENDING_SIGNATURE:
        return (
          <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        )
      case RequestStatus.SIGNED:
        return (
          <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      default:
        return null
    }
  }

  const filteredRequests = requests?.filter(request => {
    if (filter === 'all') return true
    if (filter === 'submitted') return request.requestStatus === RequestStatus.SUBMITTED
    if (filter === 'accepted') return request.requestStatus === RequestStatus.ACCEPTED
    if (filter === 'rejected') return request.requestStatus === RequestStatus.REJECTED
    return true
  }) || []

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark to-dark-lighter flex items-center justify-center">
        <div className="text-white text-xl">Chargement...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark to-dark-lighter">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Retour au dashboard</span>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Mes Demandes</h1>
          <p className="text-gray-400">
            {filteredRequests.length} demande{filteredRequests.length > 1 ? 's' : ''}
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'all'
                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                : 'bg-dark-lighter/50 text-gray-400 hover:bg-dark-lighter hover:text-white'
            }`}
          >
            Toutes ({requests?.length || 0})
          </button>
          <button
            onClick={() => setFilter('submitted')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'submitted'
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'bg-dark-lighter/50 text-gray-400 hover:bg-dark-lighter hover:text-white'
            }`}
          >
            En attente ({requests?.filter(r => r.requestStatus === RequestStatus.SUBMITTED).length || 0})
          </button>
          <button
            onClick={() => setFilter('accepted')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'accepted'
                ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                : 'bg-dark-lighter/50 text-gray-400 hover:bg-dark-lighter hover:text-white'
            }`}
          >
            Acceptées ({requests?.filter(r => r.requestStatus === RequestStatus.ACCEPTED).length || 0})
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'rejected'
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                : 'bg-dark-lighter/50 text-gray-400 hover:bg-dark-lighter hover:text-white'
            }`}
          >
            Refusées ({requests?.filter(r => r.requestStatus === RequestStatus.REJECTED).length || 0})
          </button>
        </div>

        {/* Requests List */}
        {filteredRequests.length > 0 ? (
          <div className="grid gap-4">
            {filteredRequests.map((request) => (
              <div
                key={request.id}
                className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Left Section - Main Info */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-3">
                      {getStatusIcon(request.requestStatus)}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-white">
                            Demande #{request.id}
                          </h3>
                          {getStatusBadge(request.requestStatus)}
                        </div>
                        
                        {/* Provider Info */}
                        {request.provider && typeof request.provider === 'object' && (
                          <div className="flex items-center gap-2 text-gray-400 mb-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span>
                              {request.provider.firstName && request.provider.lastName
                                ? `${request.provider.firstName} ${request.provider.lastName}`
                                : request.provider.username || request.provider.email}
                            </span>
                          </div>
                        )}

                        {/* Contract/Project Info */}
                        {request.contract && typeof request.contract === 'object' && (
                          <div className="space-y-1">
                            {request.contract.project && typeof request.contract.project === 'object' && (
                              <div className="flex items-center gap-2 text-gray-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                                <span className="text-primary font-medium">
                                  {request.contract.project.title}
                                </span>
                              </div>
                            )}
                            {request.contract.benefit && typeof request.contract.benefit === 'object' && (
                              <div className="flex items-center gap-2 text-gray-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                                <span>{request.contract.benefit.label}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Section - Date & Actions */}
                  <div className="flex flex-col items-end gap-3">
                    {request.requestDate && (
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>
                          {new Date(request.requestDate).toLocaleDateString('fr-FR', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    )}

                    {/* Actions for Provider */}
                    <div className="flex flex-wrap gap-2 justify-end">
                      {/* View Contract Button - Always visible if contract exists */}
                      {request.contract && typeof request.contract === 'object' && request.contract.id && (
                        <Link
                          href={`/project/${request.contract.project?.id}`}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          <span>Voir le détail</span>
                        </Link>
                      )}

                      {/* Complete Contract Button - Only for accepted requests */}
                      {request.requestStatus === RequestStatus.ACCEPTED && request.contract && typeof request.contract === 'object' && request.contract.id && (
                        <Link
                          href={`/contract/${request.contract.id}/complete`}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors text-sm font-medium shadow-lg shadow-primary/30"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          <span>Compléter le contrat</span>
                        </Link>
                      )}

                      {/* Signature Actions - Yousign integration */}
                      <SignatureActions request={request} onUpdate={loadRequests} />

                      {/* Accept/Reject buttons for provider - Only for pending requests */}
                      {request.requestStatus === RequestStatus.SUBMITTED && (
                        <>
                          <button
                            onClick={() => handleAcceptRequest(request.id)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>Accepter</span>
                          </button>
                          <button
                            onClick={() => handleRejectRequest(request.id)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors text-sm font-medium"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            <span>Refuser</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-dark-lighter/30 backdrop-blur-sm rounded-xl p-12 border border-gray-700/50 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {filter === 'all'
                    ? 'Aucune demande'
                    : filter === 'submitted'
                    ? 'Aucune demande en attente'
                    : filter === 'accepted'
                    ? 'Aucune demande acceptée'
                    : 'Aucune demande refusée'}
                </h3>
                <p className="text-gray-400">
                  {filter === 'all'
                    ? "Vous n'avez pas encore de demandes"
                    : `Vous n'avez pas de demandes ${
                        filter === 'submitted'
                          ? 'en attente'
                          : filter === 'accepted'
                          ? 'acceptées'
                          : 'refusées'
                      }`}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RequestListPage
