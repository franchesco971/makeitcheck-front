'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import authService from '../services/auth.service'
import User from '../models/user'
import { toast } from 'sonner'

interface DashboardHeaderProps {
  readonly user?: User | null
  readonly showAdminButton?: boolean
}

export default function DashboardHeader({ user, showAdminButton = true }: DashboardHeaderProps) {
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    if (showAdminButton) {
      setIsAdmin(authService.isAdmin())
    }
  }, [showAdminButton])

  const handleLogout = () => {
    authService.logout()
    toast.info('Vous êtes déconnecté')
    router.push('/login')
  }

  return (
    <header className="dashboard-header">
      <div className="header-content">
        <Link href="/dashboard" className="logo-section">
          <Image 
            src="/logo.png" 
            alt="MakeItCheck" 
            width={40}
            height={40}
            priority
          />
          <h1>MakeItCheck</h1>
        </Link>
        <div className="user-section">
          {isAdmin && showAdminButton && (
            <Link 
              href="/admin" 
              className="btn-admin"
              title="Accéder à l'administration"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Administration
            </Link>
          )}
          <Link href={`/profil/${user?.id}`} className="user-info group">
            <span className="user-name flex items-center gap-2">
              {user?.firstName && user?.lastName 
                ? `${user.firstName} ${user.lastName}` 
                : user?.username || 'Utilisateur'}
              <svg 
                className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </span>
            <span className="user-email">{user?.email}</span>
          </Link>
          <button className="btn-logout" onClick={handleLogout}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Déconnexion
          </button>
        </div>
      </div>
    </header>
  )
}
