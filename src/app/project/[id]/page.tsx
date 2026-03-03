'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import authService from '../../../services/auth.service'
import ProjectService from '../../../services/Project.service'
import RequestService from '../../../services/Request.service'
import { toast } from 'sonner'
import Project from '@/models/Project'
import { getProjectStatusLabel, getProjectStatusColor } from '@/utils/projectStatus'
import { getContractStatusLabel, getContractStatusColor } from '@/utils/contractStatus'

const ProjectDetailPage: React.FC = () => {
  const router = useRouter()
  const params = useParams()
  const projectId = params?.id as string
  
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    const user = authService.getCurrentUser()
    if (!user) {
      router.push('/login')
      return
    }
    setCurrentUser(user)

    loadProject()
  }, [projectId, router])

  const loadProject = async () => {
    try {
      setLoading(true)
      const projectData = await ProjectService.getProject(projectId)
      setProject(projectData)
    } catch (error) {
      console.error('Erreur lors du chargement du projet:', error)
      toast.error('Erreur lors du chargement du projet')
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const handleCancelRequests = async (contractId: string | undefined) => {
    if (!contractId) {
      toast.error('ID du contrat invalide')
      return
    }

    if (!confirm('Êtes-vous sûr de vouloir annuler toutes les demandes pour cette prestation ? Cette action est irréversible.')) {
      return
    }

    try {
      await RequestService.deleteAllRequestsByContract(contractId)
      toast.success('Toutes les demandes ont été annulées avec succès')
    } catch (error) {
      console.error('Erreur lors de l\'annulation des demandes:', error)
      toast.error('Erreur lors de l\'annulation des demandes')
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

  if (!project) {
    return null
  }

  const isOwner = currentUser && project.applicant && currentUser.id === project.applicant.id

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark to-dark-lighter py-8">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push('/dashboard')}
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Retour au dashboard</span>
          </button>

          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-4xl font-bold text-white">{project.title}</h1>
                <span className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${getProjectStatusColor(project.status)}`}>
                  {getProjectStatusLabel(project.status)}
                </span>
              </div>
              {project.event && (
                <p className="text-gray-400 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  {project.event.label}
                </p>
              )}
            </div>

            {isOwner && (
              <button
                onClick={() => router.push(`/project/${projectId}/edit`)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 border border-primary/30 text-primary rounded-lg hover:bg-primary/20 transition-all font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Éditer le projet
              </button>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Description
              </h2>
              <p className="text-gray-300 whitespace-pre-wrap">{project.description || 'Aucune description'}</p>
            </div>

            {/* Dates */}
            <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Dates importantes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Date limite</p>
                  <p className="text-white font-semibold">{formatDate(project.deadlineDate)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Date de début</p>
                  <p className="text-white font-semibold">{formatDate(project.startDate)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Date de fin</p>
                  <p className="text-white font-semibold">{formatDate(project.endDate)}</p>
                </div>
              </div>
            </div>

            {/* Location */}
            {project.location && (
              <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Localisation
                </h2>
                <div className="space-y-2">
                  {project.location.address && (
                    <p className="text-gray-300">{project.location.address}</p>
                  )}
                  <p className="text-gray-300">
                    {project.location.zipcode && `${project.location.zipcode} `}
                    {project.location.city}
                  </p>
                  {project.location.frenchDepartment && (
                    <p className="text-gray-400 text-sm">
                      {project.location.frenchDepartment.label}
                      {project.location.frenchDepartment.region && ` - ${project.location.frenchDepartment.region.label}`}
                    </p>
                  )}
                  {project.location.country && (
                    <p className="text-gray-400 text-sm">{project.location.country}</p>
                  )}
                </div>
              </div>
            )}

            {/* Benefits/Prestations demandées */}
            {project.benefits && project.benefits.length > 0 && (
              <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Prestations demandées ({project.benefits.length})
                </h2>
                <p className="text-gray-400 text-sm mb-4">Liste des prestations demandées pour ce projet</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.benefits.map((benefit) => (
                    <div key={benefit.id || `benefit-${Math.random()}`} className="flex items-center gap-3 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                      <div className="flex-shrink-0">
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <span className="text-white font-medium">{benefit.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contracts/Benefits */}
            {isOwner && project.contracts && project.contracts.length > 0 && (
              <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                  Prestations ({project.contracts.length})
                </h2>
                <div className="space-y-3">
                  {project.contracts.map((contract) => (
                    <div key={contract.id || `contract-${Math.random()}`} className="flex items-center gap-3 p-4 bg-dark/30 rounded-lg hover:bg-dark/50 transition-all">
                      <div className="flex-1 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span className="text-gray-300 font-medium">{contract.benefit?.label || 'Prestation'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 text-xs rounded-full border ${getContractStatusColor(contract.status)}`}>
                          {getContractStatusLabel(contract.status)}
                        </span>
                        <button
                          onClick={() => router.push(`/contract/${contract.id}/request/create`)}
                          className="px-4 py-2 bg-primary/10 border border-primary/30 text-primary rounded-lg hover:bg-primary/20 transition-all text-sm font-semibold flex items-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                          Créer une demande
                        </button>
                        <button
                          onClick={() => handleCancelRequests(contract.id)}
                          className="px-4 py-2 bg-red-600/10 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-600/20 transition-all text-sm font-semibold flex items-center gap-2"
                          title="Annuler toutes les demandes pour cette prestation"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Annuler les demandes
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Additional Info */}
          <div className="space-y-6">
            {/* Quick Info Card */}
            <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              <h2 className="text-xl font-bold text-white mb-4">Informations</h2>
              <div className="space-y-4">
                {/* Transport */}
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Transport gratuit</span>
                  {project.transportFree ? (
                    <span className="flex items-center gap-1 text-green-400">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Oui
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-gray-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                      Non
                    </span>
                  )}
                </div>

                {/* Applicant */}
                {project.applicant && (
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Demandeur</p>
                    <button
                      onClick={() => router.push(`/profil/${project.applicant.id}`)}
                      className="text-white font-semibold hover:text-primary transition-colors text-left"
                    >
                      {project.applicant.firstName} {project.applicant.lastName}
                    </button>
                    {project.applicant.email && (
                      <p className="text-sm text-gray-400">{project.applicant.email}</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Actions Card */}
            {isOwner && (
              <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                <h2 className="text-xl font-bold text-white mb-4">Actions</h2>
                <div className="space-y-3">
                  <button
                    onClick={() => toast.info('Édition à venir')}
                    className="w-full px-4 py-3 bg-primary/10 border border-primary/30 text-primary rounded-lg hover:bg-primary/20 transition-all font-semibold flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Éditer
                  </button>
                  
                  <button
                    onClick={() => {
                      if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
                        toast.info('Suppression à venir')
                      }
                    }}
                    className="w-full px-4 py-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/20 transition-all font-semibold flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Supprimer
                  </button>

                  <button
                    onClick={() => router.push('/dashboard')}
                    className="w-full px-4 py-3 bg-dark-lighter border border-gray-600 text-gray-300 rounded-lg hover:border-gray-500 transition-all font-semibold flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Retour
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetailPage
