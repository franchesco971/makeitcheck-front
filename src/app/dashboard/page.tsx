'use client'

import React, { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import authService from '../../services/auth.service'
import ProjectService from '../../services/Project.service'
import RequestService from '../../services/Request.service'
import { toast } from 'sonner'
import './dashboard.css'
import User from '@/models/user'
import Project from '@/models/Project'
import SearchBar from '@/components/SearchBar'
import SearchResults from '@/components/SearchResults'
import DashboardHeader from '@/components/DashboardHeader'

interface DashboardStats {
  projects: number
  contracts: number
  requests: number
  notifications: number
}

const Dashboard: React.FC = () => {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [projects, setProjects] = useState<Project[]>([])
  const [contractProjects, setContractProjects] = useState<Project[]>([])
  const [stats, setStats] = useState<DashboardStats>({
    projects: 0,
    contracts: 0,
    requests: 0,
    notifications: 0
  })
  const [loading, setLoading] = useState(true)
  const [searchResults, setSearchResults] = useState({
    projects: [],
    providers: [],
    total: 0
  })
  const [showSearchResults, setShowSearchResults] = useState(false)
  const searchContainerRef = useRef<HTMLDivElement>(null)
  const searchBarResetRef = useRef<() => void>(() => {})

  // Gérer le clic en dehors des résultats de recherche
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        if (showSearchResults) {
          setShowSearchResults(false)
          setSearchResults({
            projects: [],
            providers: [],
            total: 0
          })
          // Réinitialiser la barre de recherche
          if (searchBarResetRef.current) {
            searchBarResetRef.current()
          }
        }
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showSearchResults])

  useEffect(() => {
    const loadDashboardData = async () => {
      const currentUser = authService.getCurrentUser()
      if (!currentUser) {
        router.push('/login')
        return
      }
      setUser(currentUser)
      
      try {
        // Récupérer les 5 derniers projets de l'utilisateur via l'API dédiée
        const { projects: userProjects, total } = await ProjectService.getMyRecentProjects(5)
        setProjects(userProjects)
        
        // Récupérer les projets avec contrats
        const { projects: userContractProjects, total: totalContracts } = await ProjectService.getMyContractProjects(5)
        setContractProjects(userContractProjects)
        
        // Récupérer les demandes
        const { total: totalRequests } = await RequestService.getMyRequests()
        
        // Mettre à jour les stats
        setStats({
          projects: total,
          contracts: totalContracts,
          requests: totalRequests,
          notifications: 12 // À remplacer par de vraies données
        })
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error)
        toast.error('Erreur lors du chargement des données')
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [router])

  if (loading) {
    return (
      <div className="dashboard-loading">
        <output className="spinner-border" aria-live="polite">
          <span className="sr-only">Chargement...</span>
        </output>
      </div>
    )
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <DashboardHeader user={user} showAdminButton={true} />

      {/* Search Bar Section */}
      <section className="dashboard-search-section">
        <div className="search-container" ref={searchContainerRef}>
          <SearchBar
            onResultsChange={(results) => {
              setSearchResults(results)
              setShowSearchResults(results.total > 0)
            }}
            onResetRef={(resetFn) => {
              searchBarResetRef.current = resetFn
            }}
            showTypeFilter={true}
            showEventFilter={true}
            placeholder="Rechercher des projets ou prestataires..."
          />
        </div>

        {/* Search Results */}
        {showSearchResults && (
          <div className="search-results-container">
            <SearchResults
              results={searchResults}
              onProjectClick={() => {
                setShowSearchResults(false)
                setSearchResults({ projects: [], providers: [], total: 0 })
              }}
              onProviderClick={() => {
                setShowSearchResults(false)
                setSearchResults({ projects: [], providers: [], total: 0 })
              }}
            />
          </div>
        )}
      </section>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Welcome Section */}
          <section className="welcome-section">
            <h2>
              Bienvenue, {user?.firstName || user?.username || 'Utilisateur'} ! 👋
            </h2>
            <p>Voici un aperçu de votre activité sur MakeItCheck</p>
          </section>

          {/* Stats Cards */}
          <section className="stats-section">
            <div className="stat-card stat-projects">
              <div className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="stat-content">
                <h3>{stats.projects}</h3>
                <p>Projets actifs</p>
              </div>
              <button className="stat-action" onClick={() => router.push('/project/myprojects')}>
                Voir tout →
              </button>
            </div>

            <div className="stat-card stat-contracts">
              <div className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="stat-content">
                <h3>{stats.contracts}</h3>
                <p>Contrats</p>
              </div>
              <button className="stat-action" onClick={() => router.push('/project/mycontracts')}>
                Voir tout →
              </button>
            </div>

            <div className="stat-card stat-requests">
              <div className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div className="stat-content">
                <h3>{stats.requests}</h3>
                <p>Demandes</p>
              </div>
              <button className="stat-action" onClick={() => router.push('/request/list')}>
                Voir tout →
              </button>
            </div>

            <div className="stat-card stat-notifications">
              <div className="stat-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <div className="stat-content">
                <h3>{stats.notifications}</h3>
                <p>Notifications</p>
              </div>
              <button className="stat-action">
                Voir tout →
              </button>
            </div>
          </section>

          {/* Quick Actions */}
          {/* <section className="actions-section">
            <h3>Actions rapides</h3>
            <div className="actions-grid">
              <button className="action-card" onClick={() => router.push('/project/create')}>
                <div className="action-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span>Créer un projet</span>
              </button>

              <button className="action-card" onClick={() => router.push('/search')}>
                <div className="action-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <span>Rechercher</span>
              </button>

              <button className="action-card" onClick={() => router.push(`/profil/${user?.id}`)}>
                <div className="action-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span>Mon profil</span>
              </button>

              <button className="action-card" onClick={() => router.push('/')}>
                <div className="action-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <span>Accueil</span>
              </button>
            </div>
          </section> */}

          {/* Projects Grid - Two Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* User Projects Section */}
            <section className="projects-section">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-white">Mes Projets</h3>
                <button 
                  className="px-4 py-2 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-dark font-semibold hover:shadow-xl transition-all duration-300"
                  onClick={() => router.push('/project/create')}
                >
                  + Créer un projet
                </button>
              </div>
            
            {projects.length > 0 ? (
              <>
                <div className="grid gap-4">
                  {projects.slice(0, 5).map((project) => (
                    <Link 
                      key={project.id} 
                      href={`/project/${project.id}`}
                      className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="text-xl font-semibold text-white mb-2 hover:text-primary transition-colors">
                            {project.title}
                          </h4>
                          {project.description && (
                            <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                              {project.description}
                            </p>
                          )}
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-2 text-gray-400">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                              <span>
                                Créé le {new Date(project.startDate || '').toLocaleDateString('fr-FR', {
                                  day: '2-digit',
                                  month: 'long',
                                  year: 'numeric'
                                })}
                              </span>
                            </div>
                            {project.event && (
                              <div className="flex items-center gap-2 text-primary">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                </svg>
                                <span>{project.event.label}</span>
                              </div>
                            )}
                          </div>
                      </div>
                      <div className="ml-4">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))}
                </div>

                {/* Lien "Voir tous mes projets" si plus de 5 projets */}
                {stats.projects > 5 && (
                  <div className="mt-6 text-center">
                    <button
                      onClick={() => router.push('/project/myprojects')}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-dark-lighter/50 backdrop-blur-sm rounded-lg text-white font-semibold border border-primary/50 hover:bg-primary/10 hover:border-primary transition-all duration-300"
                    >
                      <span>Voir tous mes projets ({stats.projects})</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-dark-lighter/30 backdrop-blur-sm rounded-xl p-12 border border-gray-700/50 text-center">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white text-lg font-semibold mb-2">Aucun projet pour le moment</h4>
                    <p className="text-gray-400 mb-4">Commencez par créer votre premier projet</p>
                    <button 
                      className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-dark font-bold hover:shadow-xl transition-all duration-300"
                      onClick={() => router.push('/project/create')}
                    >
                      Créer mon premier projet
                    </button>
                  </div>
                </div>
              </div>
            )}
            </section>

            {/* Contract Projects Section */}
            <section className="projects-section">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-white">Mes Contrats</h3>
              </div>
              
              {contractProjects.length > 0 ? (
                <>
                  <div className="grid gap-4">
                    {contractProjects.slice(0, 5).map((project) => (
                      <Link 
                        key={project.id} 
                        href={`/project/${project.id}`}
                        className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2 hover:text-orange-500 transition-colors">
                              {project.title}
                            </h4>
                            {project.description && (
                              <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                                {project.description}
                              </p>
                            )}
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-2 text-gray-400">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span>
                                  Créé le {new Date(project.startDate || '').toLocaleDateString('fr-FR', {
                                    day: '2-digit',
                                    month: 'long',
                                    year: 'numeric'
                                  })}
                                </span>
                              </div>
                              {project.event && (
                                <div className="flex items-center gap-2 text-orange-500">
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                  </svg>
                                  <span>{project.event.label}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="ml-4">
                            <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Lien "Voir tous mes contrats" si plus de 5 projets */}
                  {stats.contracts > 5 && (
                    <div className="mt-6 text-center">
                      <button
                        onClick={() => router.push('/project/mycontracts')}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-dark-lighter/50 backdrop-blur-sm rounded-lg text-white font-semibold border border-orange-500/50 hover:bg-orange-500/10 hover:border-orange-500 transition-all duration-300"
                      >
                        <span>Voir tous mes contrats ({stats.contracts})</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </button>
                    </div>
                  )}
                </>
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
                      <p className="text-gray-400 mb-4">Explorez les projets disponibles</p>
                      <button 
                        className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-white font-bold hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300"
                        onClick={() => router.push('/project/list')}
                      >
                        Voir les projets
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Recent Activity */}
          <section className="activity-section">
            <h3>Activité récente</h3>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon activity-project">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="activity-content">
                  <p className="activity-title">Nouveau projet créé</p>
                  <p className="activity-time">Il y a 2 heures</p>
                </div>
              </div>

              <div className="activity-item">
                <div className="activity-icon activity-contract">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <div className="activity-content">
                  <p className="activity-title">Contrat signé</p>
                  <p className="activity-time">Il y a 5 heures</p>
                </div>
              </div>

              <div className="activity-item">
                <div className="activity-icon activity-message">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <div className="activity-content">
                  <p className="activity-title">Nouvelle demande reçue</p>
                  <p className="activity-time">Hier</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
