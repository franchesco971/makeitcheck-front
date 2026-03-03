'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import authService from '../services/auth.service'
import { toast } from 'sonner'
import './landing.css'

export default function LandingPage() {
  const router = useRouter()
  const isAuthenticated = !!authService.getCurrentUser()

  useEffect(() => {
    // Si l'utilisateur est connecté, rediriger vers le dashboard
    if (isAuthenticated) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, router])

  const handleLogout = () => {
    authService.logout()
    toast.info('Vous êtes déconnecté')
    router.push('/login')
  }

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="container">
          <div className="logo">
            <Image 
              src="/logo.png" 
              alt="MakeItCheck" 
              width={50}
              height={50}
              priority
            />
            <span>makeitcheck</span>
          </div>
          <nav className="main-nav">
            <a href="#services">Services</a>
            <a href="#proposals">Propositions</a>
            <a href="#pricing">Tarification</a>
            {isAuthenticated ? (
              <>
                <button className="btn-join" onClick={() => router.push('/dashboard')}>
                  Dashboard
                </button>
                <button className="btn-join" onClick={() => router.push('/project/list')}>
                  Mes Projets
                </button>
                <button className="btn-join" onClick={handleLogout}>
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <button className="btn-join" onClick={() => router.push('/login')}>
                  Connexion
                </button>
                <button className="btn-join" onClick={() => router.push('/register')}>
                  Rejoignez-nous
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Ensemble, réalisons vos projets<br />
              les plus fous
            </h1>
            <p className="hero-subtitle">
              MakeItCheck, c'est la rencontre entre idées et talents. Regardez la magie opérer!
            </p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => router.push('/project/create')}>
                Démarrer mon projet
              </button>
              <button className="btn-secondary" onClick={() => router.push('/register')}>
                Rejointe communauté
              </button>
            </div>
          </div>
          <div className="hero-images">
            <div className="hero-image left"></div>
            <div className="hero-logo">
              <div className="logo-circle"></div>
            </div>
            <div className="hero-image center"></div>
            <div className="hero-image right"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <h2 className="section-title">Une communauté qui grandit</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-number">5 000+</div>
                <div className="stat-label">prestataires actifs</div>
              </div>
              <div className="stat-check">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-number">10 000+</div>
                <div className="stat-label">projets réalisés</div>
              </div>
              <div className="stat-check">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 10l5 5 5-5z"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-number">95%</div>
                <div className="stat-label">de satisfaction client</div>
              </div>
              <div className="stat-info">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="stories-section">
        <div className="container">
          <h2 className="section-title">Histoires de success</h2>
          <div className="stories-grid">
            <div className="story-card">
              <div className="story-avatar">
                <div className="avatar-placeholder"></div>
              </div>
              <div className="story-content">
                <p className="story-text">
                  Grâce à MakeItCheck, j'ai trouvé le traiteur exceptionnel pour animer ce réflex!
                </p>
                <p className="story-author">— Sophie, Lyon</p>
              </div>
            </div>

            <div className="story-card">
              <div className="story-avatar">
                <div className="avatar-placeholder dark"></div>
              </div>
              <div className="story-content">
                <p className="story-text">
                  Mon chiffre d'affaires a doublé en mois.
                </p>
                <p className="story-author">— Luca, Prestataire</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Community Section */}
      <section className="join-section">
        <div className="container">
          <div className="join-content">
            <div className="join-left">
              <h2 className="section-title">Comment rejointe la communauté ?</h2>
              <div className="join-steps">
                <div className="step-group">
                  <div className="step-item">• Décrive your projet</div>
                  <div className="step-item">• Fournez your projet</div>
                  <div className="step-item">• Lance-vous & confiance</div>
                </div>
                <div className="step-group">
                  <div className="step-item">• Créez le tret profil</div>
                  <div className="step-item">• Accédés des projets variétés</div>
                  <div className="step-item">• Faîtes grandir à activité</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Faites partie et l'aventure !</h2>
          <div className="cta-buttons">
            <button className="btn-cta-primary" onClick={() => router.push('/project/create')}>
              Poster un projet
            </button>
            <button className="btn-cta-secondary" onClick={() => router.push('/register')}>
              S'inscrire comme prestataire
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <p className="footer-text">
            MakeItCheck, et center en en utilisant et peste, de nos intérêts avec à cet persones.
            Notations pour nuire en sourane pour l'étudier l'appliquer de la finition entrore aucté dispace and persecutes.
          </p>
          <div className="social-links">
            <a href="#" className="social-link" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>
            <a href="#" className="social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
