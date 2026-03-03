'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import authService from '../../../services/auth.service'
import ProjectService from '../../../services/Project.service'
import Project from '@/models/Project'
import { toast } from 'sonner'

const MyContractsPage: React.FC = () => {
  const router = useRouter()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const loadProjects = async () => {
      const currentUser = authService.getCurrentUser()
      if (!currentUser) {
        router.push('/login')
        return
      }

      try {
        // Récupérer tous les projets avec contrats (limit = 50 max par l'API)
        const { projects: userProjects, total: totalProjects } = await ProjectService.getMyContractProjects(50)
        setProjects(userProjects)
        setTotal(totalProjects)
      } catch (error) {
        console.error('Erreur lors du chargement des contrats:', error)
        toast.error('Erreur lors du chargement des contrats')
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [router])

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
            className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Retour au dashboard</span>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Mes Contrats</h1>
          <p className="text-gray-400">
            {total} projet{total > 1 ? 's' : ''} avec contrat{total > 1 ? 's' : ''}
          </p>
        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid gap-6">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/project/${project.id}`}
                className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h2 className="text-2xl font-semibold text-white mb-3 hover:text-orange-500 transition-colors">
                      {project.title}
                    </h2>
                    {project.description && (
                      <p className="text-gray-400 mb-4 line-clamp-2">
                        {project.description}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-6 text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>
                          Du {new Date(project.startDate || '').toLocaleDateString('fr-FR', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      {project.endDate && (
                        <div className="flex items-center gap-2 text-gray-400">
                          <span>
                            au {new Date(project.endDate).toLocaleDateString('fr-FR', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      )}
                      {project.event && (
                        <div className="flex items-center gap-2 text-orange-500">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                          </svg>
                          <span className="font-semibold">{project.event.label}</span>
                        </div>
                      )}
                      {project.location && (
                        <div className="flex items-center gap-2 text-gray-400">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span>
                            {project.location.city || project.location.frenchDepartment?.label || 'Non défini'}
                          </span>
                        </div>
                      )}
                      {project.contracts && project.contracts.length > 0 && (
                        <div className="flex items-center gap-2 text-orange-500">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="font-semibold">
                            {project.contracts.length} contrat{project.contracts.length > 1 ? 's' : ''}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="ml-6">
                    <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-dark-lighter/30 backdrop-blur-sm rounded-xl p-12 border border-gray-700/50 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-orange-500/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h4 className="text-white text-lg font-semibold mb-2">Aucun contrat pour le moment</h4>
                <p className="text-gray-400 mb-4">Explorez les projets disponibles pour trouver des opportunités</p>
                <button
                  className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-white font-bold hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300"
                  onClick={() => router.push('/project/list')}
                >
                  Voir les projets disponibles
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyContractsPage
