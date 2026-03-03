'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import authService from '../../services/auth.service'
import { toast } from 'sonner'
import DashboardHeader from '../../components/DashboardHeader'
import User from '@/models/user'
import '../dashboard/dashboard.css'
import './admin.css'

export default function AdminPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Vérifier que l'utilisateur est admin
    if (!authService.isAdmin()) {
      toast.error('Accès non autorisé - Réservé aux administrateurs')
      router.push('/dashboard')
      return
    }

    const currentUser = authService.getCurrentUser()
    setUser(currentUser)
  }, [router])

  const adminCards = [
    {
      id: 'users',
      title: 'Gestion des Utilisateurs',
      description: 'Voir et gérer tous les utilisateurs de la plateforme',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-blue-700',
      path: '/admin/users',
    },
    {
      id: 'requests',
      title: 'Gestion des Demandes',
      description: 'Suivre et gérer toutes les demandes de prestations',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      gradient: 'from-purple-500 to-purple-700',
      path: '/admin/requests',
    }
  ]

  return (
    <div className="dashboard">
      <DashboardHeader user={user} showAdminButton={false} />

      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Welcome Section */}
          <section className="welcome-section mb-8">
            <h2 className="text-4xl font-bold mb-4">
              ⚙️ Espace Administration
            </h2>
            <p className="text-xl text-gray-300">
              Gérez l'ensemble de la plateforme MakeItCheck
            </p>
          </section>

          {/* Admin Cards Grid */}
          <section className="admin-cards-grid grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {adminCards.map((card) => (
              <button
                key={card.id}
                className={`admin-card-modern bg-gradient-to-br ${card.gradient} rounded-xl p-8 text-left border-0 cursor-pointer transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl`}
                onClick={() => router.push(card.path)}
              >
                <div className="card-icon-modern mb-6 text-white">
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {card.title}
                </h3>
                <p className="text-white/80 text-base mb-4">
                  {card.description}
                </p>
                <div className="flex items-center gap-2 text-white font-semibold">
                  <span>Accéder</span>
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </section>

          {/* Info Section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              <h3 className="text-xl font-bold text-white mb-4">ℹ️ Informations importantes</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Accès réservé aux administrateurs avec le rôle ROLE_ADMIN</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Les données sont paginées pour de meilleures performances</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Toutes les actions sont enregistrées dans les logs</span>
                </li>
              </ul>
            </div>

            <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              <h3 className="text-xl font-bold text-white mb-4">🚀 Navigation rapide</h3>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => router.push('/dashboard')} 
                  className="quick-link-btn bg-dark-lighter/50 border border-gray-600/50 rounded-lg p-3 text-left hover:bg-primary/10 hover:border-primary transition-all"
                >
                  <span className="text-white">🏠 Tableau de bord</span>
                </button>
                <button 
                  onClick={() => router.push('/project/list')} 
                  className="quick-link-btn bg-dark-lighter/50 border border-gray-600/50 rounded-lg p-3 text-left hover:bg-primary/10 hover:border-primary transition-all"
                >
                  <span className="text-white">📁 Mes projets</span>
                </button>
                <button 
                  onClick={() => router.push(`/profil/${user?.id}`)} 
                  className="quick-link-btn bg-dark-lighter/50 border border-gray-600/50 rounded-lg p-3 text-left hover:bg-primary/10 hover:border-primary transition-all"
                >
                  <span className="text-white">👤 Mon profil</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
