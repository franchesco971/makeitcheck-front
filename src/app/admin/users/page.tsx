'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import UserService from '../../../services/User.service'
import authService from '../../../services/auth.service'
import User from '../../../models/user'
import { toast } from 'sonner'
import DashboardHeader from '../../../components/DashboardHeader'
import DataTable from '../../../components/DataTable'
import Pagination from '../../../components/Pagination'
import StatCard from '../../../components/StatCard'
import '../../dashboard/dashboard.css'
import '../admin.css'

export default function AdminUsersPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalItems, setTotalItems] = useState(0)
  const [itemsPerPage] = useState(30)

  useEffect(() => {
    // Vérifier que l'utilisateur est admin
    if (!authService.isAdmin()) {
      toast.error('Accès non autorisé')
      router.push('/dashboard')
      return
    }

    const user = authService.getCurrentUser()
    setCurrentUser(user)
    loadUsers()
  }, [currentPage, router])

  const loadUsers = async () => {
    try {
      setLoading(true)
      const { users: fetchedUsers, totalItems: total } = await UserService.getAllUsersWithPagination(currentPage, itemsPerPage)
      setUsers(fetchedUsers)
      setTotalItems(total)
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error)
      toast.error('Erreur lors du chargement des utilisateurs')
    } finally {
      setLoading(false)
    }
  }

  const totalPages = Math.ceil(totalItems / itemsPerPage)

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleViewUser = (userId: number) => {
    router.push(`/profil/${userId}`)
  }

  const columns = [
    {
      key: 'id',
      label: 'ID',
      render: (value: number) => (
        <span className="font-semibold text-primary">#{value}</span>
      )
    },
    {
      key: 'name',
      label: 'Nom complet',
      render: (_: any, user: User) => (
        <div>
          <div className="font-semibold text-white">
            {user.firstName} {user.lastName}
          </div>
          {user.username && (
            <div className="text-xs text-gray-400 mt-1">@{user.username}</div>
          )}
        </div>
      )
    },
    {
      key: 'email',
      label: 'Email',
      render: (value: string) => (
        <span className="text-blue-400">{value}</span>
      )
    },
    {
      key: 'job',
      label: 'Métier',
      render: (job: any) => (
        <span>{job?.label || '-'}</span>
      )
    },
    {
      key: 'phoneNumber',
      label: 'Téléphone',
    },
    {
      key: 'isProfessional',
      label: 'Professionnel',
      render: (value: boolean) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          value 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-gray-500/20 text-gray-400'
        }`}>
          {value ? 'Oui' : 'Non'}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, user: User) => (
        <button
          className="px-4 py-2 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors font-semibold"
          onClick={() => handleViewUser(user.id)}
        >
          👁️ Voir
        </button>
      )
    }
  ]

  return (
    <div className="dashboard">
      <DashboardHeader user={currentUser} showAdminButton={false} />

      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Header */}
          <section className="welcome-section mb-8">
            <button 
              className="mb-4 px-4 py-2 bg-dark-lighter/50 border border-gray-600/50 rounded-lg text-white hover:bg-primary/10 hover:border-primary transition-all"
              onClick={() => router.push('/admin')}
            >
              ← Retour à l'administration
            </button>
            <h2 className="text-4xl font-bold mb-2">
              👥 Gestion des Utilisateurs
            </h2>
            <p className="text-xl text-gray-300">
              Liste complète des utilisateurs de la plateforme
            </p>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              label="Total utilisateurs"
              value={totalItems}
              gradient="from-blue-500 to-blue-700"
              icon={
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              }
            />
            <StatCard
              label="Page actuelle"
              value={`${currentPage} / ${totalPages}`}
              gradient="from-purple-500 to-purple-700"
              icon={
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
            />
            <StatCard
              label="Par page"
              value={itemsPerPage}
              gradient="from-green-500 to-green-700"
              icon={
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              }
            />
          </section>

          {/* Table */}
          <DataTable
            columns={columns}
            data={users}
            loading={loading}
            emptyMessage="Aucun utilisateur trouvé"
          />

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </main>
    </div>
  )
}
