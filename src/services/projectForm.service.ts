import Event from '@/models/Event'
import FrenchDepartment from '@/models/FrenchDepartment'
import Benefit from '@/models/Benefit'
import Project from '@/models/Project'

export interface ProjectFormData {
  title: string
  event: Event | null
  deadlineDate: string
  startDate: string
  endDate: string
  description: string
  transportFree: boolean
  location: {
    address: string
    city: string
    zipcode: string
    frenchDepartment: FrenchDepartment | null
  }
  benefits: Benefit[]
}

export interface ValidationErrors {
  [key: string]: string
}

class ProjectFormService {
  /**
   * Valide les informations générales du projet (étape 1)
   */
  validateStep1(formData: ProjectFormData): ValidationErrors {
    const errors: ValidationErrors = {}

    if (!formData.title.trim()) {
      errors.title = 'Le titre est obligatoire'
    }
    if (!formData.event) {
      errors.event = "L'événement est obligatoire"
    }
    if (!formData.deadlineDate) {
      errors.deadlineDate = 'La date de deadline est obligatoire'
    }
    if (!formData.startDate) {
      errors.startDate = 'La date de début est obligatoire'
    }
    if (!formData.endDate) {
      errors.endDate = 'La date de fin est obligatoire'
    }
    if (!formData.description.trim()) {
      errors.description = 'La description est obligatoire'
    }

    return errors
  }

  /**
   * Valide la localisation du projet (étape 2)
   */
  validateStep2(formData: ProjectFormData): ValidationErrors {
    const errors: ValidationErrors = {}

    if (!formData.location.frenchDepartment) {
      errors.location = 'La région et le département sont obligatoires'
    }

    return errors
  }

  /**
   * Valide les prestations du projet (étape 3)
   */
  validateStep3(formData: ProjectFormData): ValidationErrors {
    const errors: ValidationErrors = {}

    if (!formData.benefits || formData.benefits.length === 0) {
      errors.benefits = 'Vous devez sélectionner au moins une prestation'
    }

    return errors
  }

  /**
   * Valide toutes les étapes du formulaire
   */
  validateAllSteps(formData: ProjectFormData): ValidationErrors {
    return {
      ...this.validateStep1(formData),
      ...this.validateStep2(formData),
      ...this.validateStep3(formData)
    }
  }

  /**
   * Vérifie si le formulaire est valide
   */
  isFormValid(formData: ProjectFormData): boolean {
    const errors = this.validateAllSteps(formData)
    return Object.keys(errors).length === 0
  }

  /**
   * Convertit les données du formulaire en objet Project pour l'API
   */
  convertFormDataToProject(formData: ProjectFormData): Project {
    const project = new Project()
    project.title = formData.title
    project.event = formData.event!
    project.deadlineDate = formData.deadlineDate
    project.startDate = formData.startDate
    project.endDate = formData.endDate
    project.description = formData.description
    project.transportFree = formData.transportFree
    project.status = 1 // DRAFT
    
    // La localisation est obligatoire (validée à l'étape 2)
    project.location = {
      address: formData.location.address || '',
      city: formData.location.city || '',
      zipcode: formData.location.zipcode || '',
      frenchDepartment: formData.location.frenchDepartment!,
      country: 'France'
    }
    
    project.benefits = formData.benefits

    return project
  }

  /**
   * Ajoute une prestation à la liste si elle n'existe pas déjà
   */
  addBenefitToList(benefits: Benefit[], benefit: Benefit): Benefit[] {
    if (!benefits.some(b => b.id === benefit.id)) {
      return [...benefits, benefit]
    }
    return benefits
  }

  /**
   * Retire une prestation de la liste
   */
  removeBenefitFromList(benefits: Benefit[], benefitId: string): Benefit[] {
    return benefits.filter(b => b.id !== benefitId)
  }

  /**
   * Crée un état initial vide pour le formulaire
   */
  createEmptyFormData(): ProjectFormData {
    return {
      title: '',
      event: null,
      deadlineDate: '',
      startDate: '',
      endDate: '',
      description: '',
      transportFree: false,
      location: {
        address: '',
        city: '',
        zipcode: '',
        frenchDepartment: null
      },
      benefits: []
    }
  }

  /**
   * Convertit un projet existant en données de formulaire (pour l'édition)
   */
  convertProjectToFormData(project: Project): ProjectFormData {
    return {
      title: project.title || '',
      event: project.event || null,
      deadlineDate: project.deadlineDate || '',
      startDate: project.startDate || '',
      endDate: project.endDate || '',
      description: project.description || '',
      transportFree: project.transportFree || false,
      location: {
        address: project.location?.address || '',
        city: project.location?.city || '',
        zipcode: project.location?.zipcode || '',
        frenchDepartment: project.location?.frenchDepartment || null
      },
      benefits: project.benefits || []
    }
  }
}

export default new ProjectFormService()
