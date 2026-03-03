import fetchWrapper from "./fetchWrapper";
import { API_URL } from "../config";
import Project from "../models/Project";
import authService from "./auth.service";
import benefitService from "./benefit.service";
import UserService from "./User.service";
import utils from "./utils";

class ProjectService {
    public static readonly ITEM_NAME = "projects";

    async getProjects(term: string = "", group: string = "", property: string = "title"): Promise<Project[]> {
        const response = await fetchWrapper.get<any>(API_URL + ProjectService.ITEM_NAME + utils.addParameters(term, group, property))
        return response['hydra:member']
    }

    async getMyRecentProjects(limit: number = 10): Promise<{ projects: Project[], total: number }> {
        try {
            const response = await fetchWrapper.get<{ projects: Project[], total: number, limit: number }>(
                API_URL + ProjectService.ITEM_NAME + '/my-recent?limit=' + limit
            )
            return {
                projects: response.projects,
                total: response.total
            }
        } catch (error) {
            console.error("Error fetching my recent projects:", error)
            return { projects: [], total: 0 }
        }
    }

    async getMyContractProjects(limit: number = 10): Promise<{ projects: Project[], total: number }> {
        try {
            const response = await fetchWrapper.get<{ projects: Project[], total: number, limit: number }>(
                API_URL + ProjectService.ITEM_NAME + '/my-contracts?limit=' + limit
            )
            return {
                projects: response.projects,
                total: response.total
            }
        } catch (error) {
            console.error("Error fetching my contract projects:", error)
            return { projects: [], total: 0 }
        }
    }

    async getProject(id: string): Promise<Project> {
        const response = await fetchWrapper.get<Project>(API_URL + ProjectService.ITEM_NAME + '/' + id)
        return response
    }

    async postProject(project: Project): Promise<Project> {
        const eventIri = utils.getColApiRessourceName('event', project.event.id)
        const applicantIri = utils.getColApiRessourceName('user', authService.getCurrentUser()?.id.toString() || '')
        const frenchDepartmentIri = utils.getColApiRessourceName('french_department', project.location?.frenchDepartment?.id || '')
        let locationToPost = undefined
        if (project.location?.frenchDepartment) {
            locationToPost = {
                address: project.location.address,
                city: project.location.city,
                zipcode: project.location.zipcode,
                country: project.location.country,
                frenchDepartment: frenchDepartmentIri
            }
        }

        let benefitsToPost = benefitService.getBenefitIris(project.benefits ?? [])
        
        // Créer un objet propre avec seulement les champs nécessaires
        let toPost = {
            title: project.title,
            description: project.description,
            deadlineDate: project.deadlineDate,
            startDate: project.startDate,
            endDate: project.endDate,
            transportFree: project.transportFree,
            event: eventIri,
            applicant: applicantIri,
            location: locationToPost,
            benefits: benefitsToPost
        }

        try {
            const response = await fetchWrapper.post<Project>(API_URL + ProjectService.ITEM_NAME, toPost)
            return response
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async putProject(project: Project): Promise<Project> {
        let toPut = this.getProjectToPost(project)

        try {
            const response = await fetchWrapper.put<Project>(API_URL + ProjectService.ITEM_NAME + '/' + project.id, toPut)
            return response
        } catch (error) {
            return Promise.reject(error)
        }
    }

    getProjectToPost(project: Project): any {
        const eventIri = utils.getColApiRessourceName('event', project.event.id)
        const applicantIri = utils.getColApiRessourceName('user', authService.getCurrentUser()?.id.toString() || '')
        const frenchDepartmentIri = utils.getColApiRessourceName('french_department', project.location?.frenchDepartment?.id || '')
        
        let locationToPost = project.location ? {
            address: project.location.address,
            city: project.location.city,
            zipcode: project.location.zipcode,
            country: project.location.country,
            frenchDepartment: frenchDepartmentIri
        } : { frenchDepartment: frenchDepartmentIri }
        
        let benefitsToPost = benefitService.getBenefitIris(project.benefits ?? [])
        
        // Créer un objet propre avec seulement les champs nécessaires
        return {
            title: project.title,
            description: project.description,
            deadlineDate: project.deadlineDate,
            startDate: project.startDate,
            endDate: project.endDate,
            transportFree: project.transportFree,
            event: eventIri,
            applicant: applicantIri,
            location: locationToPost,
            benefits: benefitsToPost
        }
    }
}

export default new ProjectService;