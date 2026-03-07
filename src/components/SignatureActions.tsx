'use client'

import React, { useState } from 'react'
import Request from '@/models/Request'
import { RequestStatus } from '@/utils/requestStatus'
import RequestService from '@/services/Request.service'
import { toast } from 'sonner'

interface SignatureActionsProps {
  request: Request
  onUpdate?: () => void
}

export default function SignatureActions({ request, onUpdate }: SignatureActionsProps) {
  const [loading, setLoading] = useState(false)
  const [downloading, setDownloading] = useState(false)

  // Envoyer pour signature
  const handleSendForSignature = async () => {
    if (!confirm('Envoyer ce contrat pour signature électronique ?')) {
      return
    }

    setLoading(true)
    try {
      const response = await RequestService.sendForSignature(request.id)
      
      if (response.success) {
        toast.success('Contrat envoyé pour signature ! Les parties vont recevoir un email.')
        onUpdate?.()
      } else {
        toast.error(response.message || 'Erreur lors de l\'envoi pour signature')
      }
    } catch (error: any) {
      console.error('Error sending for signature:', error)
      toast.error(error.message || 'Erreur lors de l\'envoi pour signature')
    } finally {
      setLoading(false)
    }
  }

  // Télécharger le document signé
  const handleDownloadSignedDocument = async () => {
    setDownloading(true)
    try {
      const blob = await RequestService.downloadSignedDocument(request.id)
      
      // Créer un lien de téléchargement
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `Contrat_Signe_REQUEST_${request.id}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
      
      toast.success('Document téléchargé avec succès')
    } catch (error: any) {
      console.error('Error downloading signed document:', error)
      toast.error('Erreur lors du téléchargement du document')
    } finally {
      setDownloading(false)
    }
  }

  // Bouton "Envoyer pour signature" - uniquement si ACCEPTED
  if (request.requestStatus === RequestStatus.ACCEPTED && !request.yousignSignatureRequestId) {
    return (
      <button
        onClick={handleSendForSignature}
        disabled={loading}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg transition-all duration-200 text-sm font-medium shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Envoi en cours...</span>
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <span>Envoyer pour signature</span>
          </>
        )}
      </button>
    )
  }

  // Badge "En cours de signature" - si PENDING_SIGNATURE
  if (request.requestStatus === RequestStatus.PENDING_SIGNATURE) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 rounded-lg">
          <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-medium">En attente de signature...</span>
        </div>
        
        <div className="text-xs text-gray-400">
          {request.yousignStatus === 'ongoing' && 'Signatures en cours'}
        </div>
      </div>
    )
  }

  // Bouton "Télécharger le contrat signé" - si SIGNED
  if (request.requestStatus === RequestStatus.SIGNED) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-medium">Contrat signé</span>
        </div>

        <button
          onClick={handleDownloadSignedDocument}
          disabled={downloading}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white rounded-lg transition-all duration-200 text-sm font-medium shadow-lg shadow-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {downloading ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Téléchargement...</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Télécharger le PDF signé</span>
            </>
          )}
        </button>

        {request.signedAt && (
          <div className="text-xs text-gray-400">
            Signé le {new Date(request.signedAt).toLocaleDateString('fr-FR')}
          </div>
        )}
      </div>
    )
  }

  return null
}
