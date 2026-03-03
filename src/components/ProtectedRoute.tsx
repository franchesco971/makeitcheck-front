'use client'

import React, { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import authService from '../services/auth.service'

interface ProtectedRouteProps {
  children: React.ReactNode
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const router = useRouter()
  const pathname = usePathname()
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)

  useEffect(() => {
    // Routes publiques
    const publicRoutes = ['/', '/login', '/register']
    
    if (publicRoutes.includes(pathname ?? '')) {
      setIsAuthenticated(true)
      return
    }

    // Vérifier l'authentification
    const user = authService.getCurrentUser()
    
    if (!user) {
      // Pas connecté, rediriger vers login
      router.push('/login')
      setIsAuthenticated(false)
    } else {
      setIsAuthenticated(true)
    }
  }, [pathname, router])

  // Afficher un loader pendant la vérification
  if (isAuthenticated === null) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div className="spinner-border" role="status">
          <span className="sr-only">Chargement...</span>
        </div>
      </div>
    )
  }

  // Si non authentifié, ne rien afficher (redirection en cours)
  if (!isAuthenticated) {
    return null
  }

  return <>{children}</>
}

export default ProtectedRoute

