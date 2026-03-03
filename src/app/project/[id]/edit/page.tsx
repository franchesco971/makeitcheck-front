'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import authService from '../../../../services/auth.service'
import ProjectService from '../../../../services/Project.service'
import benefitService from '../../../../services/benefit.service'
import eventService from '../../../../services/event.service'
import LocationService from '../../../../services/Location.service'
import { toast } from 'sonner'
import Project from '@/models/Project'
import Benefit from '@/models/Benefit'
import MEvent from '@/models/Event'
import FrenchRegion from '@/models/FrenchRegion'
import FrenchDepartment from '@/models/FrenchDepartment'

const ProjectEditPage: React.FC = () => {
  const router = useRouter()
  const params = useParams()
  const projectId = params?.id as string
  
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  
  // Form data
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [deadlineDate, setDeadlineDate] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [transportFree, setTransportFree] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<string>('')
  const [selectedRegion, setSelectedRegion] = useState<string>('')
  const [selectedDepartment, setSelectedDepartment] = useState<string>('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [zipcode, setZipcode] = useState('')
  const [country, setCountry] = useState('France')
  
  // Lists
  const [events, setEvents] = useState<MEvent[]>([])
  const [allBenefits, setAllBenefits] = useState<Benefit[]>([])
  const [regions, setRegions] = useState<FrenchRegion[]>([])
  const [departments, setDepartments] = useState<FrenchDepartment[]>([])
  
  // Selected benefits
  const [selectedBenefits, setSelectedBenefits] = useState<{benefit: Benefit, contractId?: string}[]>([])
  
  // Tabs
  const [activeTab, setActiveTab] = useState<'info' | 'location' | 'benefits'>('info')

  useEffect(() => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) {
      router.push('/login')
      return
    }

    loadData()
  }, [projectId, router])

  const loadData = async () => {
    try {
      setLoading(true)
      
      // Charger le projet
      const projectData = await ProjectService.getProject(projectId)
      setProject(projectData)
      
      // Remplir les champs du formulaire
      setTitle(projectData.title || '')
      setDescription(projectData.description || '')
      setDeadlineDate(projectData.deadlineDate ? formatDateForInput(projectData.deadlineDate) : '')
      setStartDate(projectData.startDate ? formatDateForInput(projectData.startDate) : '')
      setEndDate(projectData.endDate ? formatDateForInput(projectData.endDate) : '')
      setTransportFree(projectData.transportFree || false)
      setSelectedEvent(projectData.event?.id ? String(projectData.event.id) : '')
      
      if (projectData.location) {
        setAddress(projectData.location.address || '')
        setCity(projectData.location.city || '')
        setZipcode(projectData.location.zipcode || '')
        setCountry(projectData.location.country || 'France')
        
        if (projectData.location.frenchDepartment) {
          setSelectedDepartment(projectData.location.frenchDepartment.id || '')
          if (projectData.location.frenchDepartment.region) {
            setSelectedRegion(projectData.location.frenchDepartment.region.id || '')
          }
        }
      }
      
      // Charger les listes pour les sélecteurs D'ABORD
      const [eventsData, benefitsData, regionsData] = await Promise.all([
        eventService.getEvents(),
        benefitService.getBenefits(),
        LocationService.getRegions()
      ])
      
      // Normaliser les IDs des événements pour qu'ils soient tous des strings
      const normalizedEvents = eventsData.map(e => ({
        ...e,
        id: String(e.id)
      }))
      
      // Normaliser les IDs des prestations pour qu'ils soient tous des strings
      const normalizedBenefits = benefitsData.map(b => ({
        ...b,
        id: String(b.id)
      }))
      
      setEvents(normalizedEvents)
      setAllBenefits(normalizedBenefits)
      setRegions(regionsData)
      
      // ENSUITE charger les prestations existantes depuis les contrats
      if (projectData.contracts && projectData.contracts.length > 0) {
        const existingBenefits = projectData.contracts
          .filter(contract => contract.benefit)
          .map(contract => {
            // Normaliser la prestation pour s'assurer que l'ID est une string
            const benefit = contract.benefit!
            return {
              benefit: {
                ...benefit,
                id: String(benefit.id)
              },
              contractId: contract.id
            }
          })
        setSelectedBenefits(existingBenefits)
      }
      
      // Si une région est sélectionnée, charger les départements
      if (projectData.location?.frenchDepartment?.region?.id) {
        const depts = await LocationService.getDepartments(projectData.location.frenchDepartment.region.id)
        setDepartments(depts)
      }
      
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error)
      toast.error('Erreur lors du chargement des données')
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  const formatDateForInput = (dateString: string): string => {
    const date = new Date(dateString)
    return date.toISOString().split('T')[0]
  }

  const handleRegionChange = async (regionId: string) => {
    setSelectedRegion(regionId)
    setSelectedDepartment('')
    
    if (regionId) {
      try {
        const depts = await LocationService.getDepartments(regionId)
        setDepartments(depts)
      } catch (error) {
        console.error('Erreur lors du chargement des départements:', error)
        toast.error('Erreur lors du chargement des départements')
      }
    } else {
      setDepartments([])
    }
  }

  const handleAddBenefit = () => {
    setSelectedBenefits([...selectedBenefits, { benefit: new Benefit() }])
  }

  const handleRemoveBenefit = (index: number) => {
    const newBenefits = [...selectedBenefits]
    newBenefits.splice(index, 1)
    setSelectedBenefits(newBenefits)
  }

  const handleBenefitChange = (index: number, benefitId: string) => {
    const benefit = allBenefits.find(b => String(b.id) === benefitId)
    if (benefit) {
      const newBenefits = [...selectedBenefits]
      newBenefits[index] = { 
        benefit, 
        contractId: undefined // Nouvelle prestation, pas de contractId
      }
      setSelectedBenefits(newBenefits)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title || !selectedEvent || !deadlineDate || !startDate || !endDate) {
      toast.error('Veuillez remplir tous les champs obligatoires')
      return
    }

    setSaving(true)
    
    try {
      // Trouver l'événement sélectionné
      const selectedEventObj = events.find(e => e.id === selectedEvent)
      
      if (!selectedEventObj) {
        toast.error('Événement sélectionné invalide')
        setSaving(false)
        return
      }
      
      // Préparer l'objet projet à envoyer
      const updatedProject: Project = {
        ...project!,
        title,
        description,
        deadlineDate,
        startDate,
        endDate,
        transportFree,
        event: selectedEventObj,
        location: {
          address,
          city,
          zipcode,
          country,
          frenchDepartment: departments.find(d => d.id === selectedDepartment)
        },
        benefits: selectedBenefits
          .filter(sb => sb.benefit.id)
          .map(sb => ({
            id: sb.benefit.id,
            label: sb.benefit.label
          }))
      }

      await ProjectService.putProject(updatedProject)
      
      toast.success('Projet mis à jour avec succès')
      router.push(`/project/${projectId}`)
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error)
      toast.error('Erreur lors de la mise à jour du projet')
    } finally {
      setSaving(false)
    }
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark to-dark-lighter py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push(`/project/${projectId}`)}
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Retour au projet</span>
          </button>

          <h1 className="text-4xl font-bold text-white mb-2">Éditer le projet</h1>
          <p className="text-gray-400">Modifiez les informations et gérez les prestations</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Tabs */}
          <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl border border-gray-700/50 overflow-hidden mb-6">
            <div className="flex border-b border-gray-700/50">
              <button
                type="button"
                onClick={() => setActiveTab('info')}
                className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'info'
                    ? 'bg-primary/10 text-primary border-b-2 border-primary'
                    : 'text-gray-400 hover:text-white hover:bg-dark-lighter/30'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Informations
                </div>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('location')}
                className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'location'
                    ? 'bg-primary/10 text-primary border-b-2 border-primary'
                    : 'text-gray-400 hover:text-white hover:bg-dark-lighter/30'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Localisation
                </div>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('benefits')}
                className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                  activeTab === 'benefits'
                    ? 'bg-primary/10 text-primary border-b-2 border-primary'
                    : 'text-gray-400 hover:text-white hover:bg-dark-lighter/30'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                  Prestations ({selectedBenefits.length})
                </div>
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {/* Info Tab */}
              {activeTab === 'info' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Titre du projet <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Ex: Shooting photo pour campagne publicitaire"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Type d'événement <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={selectedEvent}
                      onChange={(e) => setSelectedEvent(e.target.value)}
                      className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      required
                    >
                      <option value="">Sélectionnez un type d'événement</option>
                      {events.map(event => (
                        <option key={event.id} value={event.id}>{event.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                      placeholder="Décrivez votre projet en détail..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Date limite <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        value={deadlineDate}
                        onChange={(e) => setDeadlineDate(e.target.value)}
                        className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Date de début <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Date de fin <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="transportFree"
                      checked={transportFree}
                      onChange={(e) => setTransportFree(e.target.checked)}
                      className="w-5 h-5 rounded border-gray-700 bg-dark text-primary focus:ring-primary focus:ring-2 focus:ring-offset-0 transition-all cursor-pointer"
                    />
                    <label htmlFor="transportFree" className="text-gray-300 cursor-pointer select-none">
                      Transport pris en charge
                    </label>
                  </div>
                </div>
              )}

              {/* Location Tab */}
              {activeTab === 'location' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Adresse
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Ex: 123 Rue de la Paix"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Code postal
                      </label>
                      <input
                        type="text"
                        value={zipcode}
                        onChange={(e) => setZipcode(e.target.value)}
                        className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="Ex: 75001"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Ville
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="Ex: Paris"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Région
                      </label>
                      <select
                        value={selectedRegion}
                        onChange={(e) => handleRegionChange(e.target.value)}
                        className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      >
                        <option value="">Sélectionnez une région</option>
                        {regions.map(region => (
                          <option key={region.id} value={region.id}>{region.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-300 mb-2">
                        Département
                      </label>
                      <select
                        value={selectedDepartment}
                        onChange={(e) => setSelectedDepartment(e.target.value)}
                        className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        disabled={!selectedRegion}
                      >
                        <option value="">Sélectionnez un département</option>
                        {departments.map(dept => (
                          <option key={dept.id} value={dept.id}>{dept.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                      Pays
                    </label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Ex: France"
                    />
                  </div>
                </div>
              )}

              {/* Benefits Tab */}
              {activeTab === 'benefits' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">Prestations demandées</h3>
                      <p className="text-sm text-gray-400 mt-1">
                        Gérez les prestations pour ce projet. Les modifications créeront de nouveaux contrats.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddBenefit}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 text-primary rounded-lg hover:bg-primary/20 transition-all font-semibold"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Ajouter
                    </button>
                  </div>

                  {selectedBenefits.length === 0 ? (
                    <div className="text-center py-12 bg-dark/30 rounded-lg border border-gray-700/50 border-dashed">
                      <svg className="w-16 h-16 mx-auto text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <p className="text-gray-400">Aucune prestation ajoutée</p>
                      <p className="text-sm text-gray-500 mt-2">Cliquez sur "Ajouter" pour commencer</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {selectedBenefits.map((item, index) => {
                        const benefitId = item.benefit?.id ? String(item.benefit.id) : '';
                        
                        return (
                          <div key={`benefit-${index}-${item.benefit.id || 'new'}`} className="flex items-center gap-4 p-4 bg-dark/30 rounded-lg border border-gray-700/50">
                            <div className="flex-1">
                              <select
                                defaultValue={benefitId}
                                onChange={(e) => handleBenefitChange(index, e.target.value)}
                                className="w-full px-4 py-3 bg-dark border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                              >
                                <option value="">Sélectionnez une prestation</option>
                                {allBenefits.map(benefit => (
                                  <option 
                                    key={benefit.id} 
                                    value={String(benefit.id)}
                                  >
                                    {benefit.label}
                                  </option>
                                ))}
                              </select>
                              {item.contractId && (
                                <p className="text-xs text-gray-500 mt-2">
                                  Contrat existant - La modification créera un nouveau contrat
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveBenefit(index)}
                              className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all"
                              title="Supprimer"
                            >
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => router.push(`/project/${projectId}`)}
              className="px-6 py-3 bg-gray-700/30 border border-gray-700 text-gray-300 rounded-lg hover:bg-gray-700/50 transition-all font-semibold"
              disabled={saving}
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary border border-primary/30 text-white rounded-lg hover:bg-primary-dark transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  <span>Enregistrement...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Enregistrer les modifications</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProjectEditPage
