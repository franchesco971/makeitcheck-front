'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import RequestService from '../../../services/Request.service'
import authService from '../../../services/auth.service'
import Request from '../../../models/Request'
import User from '@/models/user'
import { toast } from 'sonner'
import { RequestStatus, getRequestStatusLabel, getRequestStatusColor } from '../../../utils/requestStatus'
import DashboardHeader from '../../../components/DashboardHeader'
import DataTable from '../../../components/DataTable'
import Pagination from '../../../components/Pagination'
import StatCard from '../../../components/StatCard'
import '../../dashboard/dashboard.css'
import '../admin.css'

export default function AdminRequestsPage() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [requests, setRequests] = useState<Request[]>([])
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
    loadRequests()
  }, [currentPage, router])

  const loadRequests = async () => {
    try {
      setLoading(true)
      const { requests: fetchedRequests, totalItems: total } = await RequestService.getAllRequestsWithPagination(currentPage, itemsPerPage)
      setRequests(fetchedRequests)
      setTotalItems(total)
    } catch (error) {
      console.error('Erreur lors du chargement des demandes:', error)
      toast.error('Erreur lors du chargement des demandes')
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

  const formatDate = (dateString?: string) => {
    if (!dateString) return '-'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return dateString
    }
  }

  const getProviderName = (provider?: any) => {
    if (!provider) return '-'
    if (typeof provider === 'string') return provider
    return `${provider.firstName} ${provider.lastName}`
  }

  const getContractInfo = (contract?: any) => {
    if (!contract) return '-'
    if (typeof contract === 'string') {
      const regex = /\/(\d+)$/
      const match = regex.exec(contract)
      return match ? `Contrat #${match[1]}` : contract
    }
    return contract.title || `Contrat #${contract.id}`
  }

  const getStatusBadgeClass = (status: number) => {
    const color = getRequestStatusColor(status)
    const colorMap: Record<string, string> = {
      'pending': 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
      'accepted': 'bg-green-500/20 text-green-400 border border-green-500/30',
      'rejected': 'bg-red-500/20 text-red-400 border border-red-500/30',
      'default': 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
    }
    return colorMap[color] || colorMap['default']
  }

  const columns = [
    {
      key: 'id',
      label: 'ID',
      render: (value: string) => (
        <span className="font-semibold text-primary">#{value}</span>
      )
    },
    {
      key: 'contract',
      label: 'Contrat',
      render: (contract: any) => (
        <span className="text-white font-medium">{getContractInfo(contract)}</span>
      )
    },
    {
      key: 'provider',
      label: 'Prestataire',
      render: (provider: any) => (
        <span className="text-gray-300">{getProviderName(provider)}</span>
      )
    },
    {
      key: 'requestStatus',
      label: 'Statut',
      render: (status: number) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeClass(status)}`}>
          {getRequestStatusLabel(status)}
        </span>
      )
    },
    {
      key: 'requestDate',
      label: 'Date demande',
      render: (date: string) => (
        <span className="text-sm">{formatDate(date)}</span>
      )
    },
    {
      key: 'confirmationDate',
      label: 'Date confirmation',
      render: (date: string) => (
        <span className="text-sm">{formatDate(date)}</span>
      )
    }
  ]

  const pendingCount = requests.filter(r => r.requestStatus === RequestStatus.PENDING).length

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
              📋 Gestion des Demandes
            </h2>
            <p className="text-xl text-gray-300">
              Liste complète des demandes de la plateforme
            </p>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              label="Total demandes"
              value={totalItems}
              gradient="from-purple-500 to-purple-700"
              icon={
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              }
            />
            <StatCard
              label="Page actuelle"
              value={`${currentPage} / ${totalPages}`}
              gradient="from-pink-500 to-pink-700"
              icon={
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
            />
            <StatCard
              label="En attente"
              value={pendingCount}
              gradient="from-yellow-500 to-yellow-700"
              icon={
                <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
          </section>

          {/* Table */}
          <DataTable
            columns={columns}
            data={requests}
            loading={loading}
            emptyMessage="Aucune demande trouvée"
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
