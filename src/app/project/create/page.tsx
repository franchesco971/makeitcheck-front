'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import authService from '../../../services/auth.service'
import ProjectService from '../../../services/Project.service'
import eventService from '../../../services/event.service'
import LocationService from '../../../services/Location.service'
import benefitService from '../../../services/benefit.service'
import projectFormService from '../../../services/projectForm.service'
import type { ProjectFormData } from '../../../services/projectForm.service'
import { toast } from 'sonner'
import Event from '@/models/Event'
import FrenchRegion from '@/models/FrenchRegion'
import FrenchDepartment from '@/models/FrenchDepartment'
import Benefit from '@/models/Benefit'
import StepsProgress from './components/StepsProgress'
import StepOne from './components/StepOne'
import StepTwo from './components/StepTwo'
import StepThree from './components/StepThree'

const CreateProjectPage: React.FC = () => {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [events, setEvents] = useState<Event[]>([])
  const [regions, setRegions] = useState<FrenchRegion[]>([])
  const [departments, setDepartments] = useState<FrenchDepartment[]>([])
  const [selectedRegion, setSelectedRegion] = useState<FrenchRegion | null>(null)
  const [benefits, setBenefits] = useState<Benefit[]>([])

  const [formData, setFormData] = useState<ProjectFormData>(
    projectFormService.createEmptyFormData()
  )

  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const currentUser = authService.getCurrentUser()
    if (!currentUser) {
      router.push('/login')
      return
    }

    loadInitialData()
  }, [router])

  const loadInitialData = async () => {
    try {
      const [eventsData, regionsData, benefitsData] = await Promise.all([
        eventService.getEvents(),
        LocationService.getRegions(),
        benefitService.getBenefits()
      ])
      setEvents(eventsData)
      setRegions(regionsData)
      setBenefits(benefitsData)
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error)
      toast.error('Erreur lors du chargement des données')
    }
  }

  const loadDepartments = async (regionId: string) => {
    try {
      const departmentsData = await LocationService.getDepartments(regionId)
      setDepartments(departmentsData)
    } catch (error) {
      console.error('Erreur lors du chargement des départements:', error)
      toast.error('Erreur lors du chargement des départements')
    }
  }

  const validateStep1 = (): boolean => {
    const newErrors = projectFormService.validateStep1(formData)
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = (): boolean => {
    const newErrors = projectFormService.validateStep2(formData)
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep3 = (): boolean => {
    const newErrors = projectFormService.validateStep3(formData)
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2)
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Vérifier qu'on est bien à l'étape 3
    if (currentStep !== 3) {
      console.warn('handleSubmit appelé alors qu\'on n\'est pas à l\'étape 3')
      return
    }
    
    if (!validateStep1() || !validateStep2() || !validateStep3()) {
      toast.error('Veuillez remplir tous les champs obligatoires et sélectionner au moins une prestation')
      return
    }

    setLoading(true)

    try {
      // Convertir les données du formulaire en objet Project
      const project = projectFormService.convertFormDataToProject(formData)
      
      const createdProject = await ProjectService.postProject(project)

      if (!createdProject?.id || Array.isArray(createdProject)) {
        toast.error('Erreur lors de la création du projet')
        return
      }

      toast.success('Projet créé avec succès !')
      router.push(`/project/${createdProject.id}`)
    } catch (error) {
      console.error('Erreur lors de la création du projet:', error)
      toast.error('Erreur lors de la création du projet')
    } finally {
      setLoading(false)
    }
  }

  const addBenefit = (benefit: Benefit) => {
    setFormData(prev => ({
      ...prev,
      benefits: projectFormService.addBenefitToList(prev.benefits, benefit)
    }))
  }

  const removeBenefit = (benefitId: string) => {
    setFormData(prev => ({
      ...prev,
      benefits: projectFormService.removeBenefitFromList(prev.benefits, benefitId)
    }))
  }

  const handleRegionChange = (regionId: string) => {
    const region = regions.find(r => r.id === regionId)
    setSelectedRegion(region || null)
    if (region) {
      loadDepartments(region.id)
    }
    setFormData({
      ...formData,
      location: { ...formData.location, frenchDepartment: null }
    })
  }

  const handleStepOneChange = (updates: Partial<{
    title: string
    event: Event | null
    deadlineDate: string
    startDate: string
    endDate: string
    description: string
    transportFree: boolean
  }>) => {
    setFormData(prev => ({
      ...prev,
      ...updates
    }))
  }

  const handleStepTwoChange = (updates: Partial<{
    address: string
    city: string
    zipcode: string
    frenchDepartment: FrenchDepartment | null
  }>) => {
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location,
        ...updates
      }
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark to-dark-lighter py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push('/dashboard')}
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Retour au dashboard</span>
          </button>
          <h1 className="text-4xl font-bold text-white mb-2">Créer un projet</h1>
          <p className="text-gray-400">Complétez les informations en 3 étapes</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <StepsProgress 
            currentStep={currentStep} 
            steps={[
              { number: 1, label: 'Informations' },
              { number: 2, label: 'Localisation' },
              { number: 3, label: 'Prestations' }
            ]}
          />
        </div>

        {/* Form Card */}
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-xl p-8 border border-gray-700/50">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Informations générales */}
            {currentStep === 1 && (
              <StepOne 
                formData={formData}
                events={events}
                errors={errors}
                onChange={handleStepOneChange}
              />
            )}

            {/* Step 2: Localisation */}
            {currentStep === 2 && (
              <StepTwo 
                formData={formData.location}
                regions={regions}
                departments={departments}
                selectedRegion={selectedRegion}
                errors={errors}
                onChange={handleStepTwoChange}
                onRegionChange={handleRegionChange}
              />
            )}

            {/* Step 3: Benefits/Prestations */}
            {currentStep === 3 && (
              <StepThree 
                benefits={benefits}
                selectedBenefits={formData.benefits}
                onAddBenefit={addBenefit}
                onRemoveBenefit={removeBenefit}
                error={errors.benefits}
              />
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-700">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                  currentStep === 1
                    ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                    : 'bg-dark-lighter border border-gray-600 text-white hover:border-primary hover:text-primary'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Précédent
              </button>

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-dark font-bold hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                >
                  Suivant
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading || formData.benefits.length === 0}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-dark font-bold hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Création...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Créer le projet
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateProjectPage
