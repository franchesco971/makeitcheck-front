import Availability from '../models/Availability';
import fetchWrapper from './fetchWrapper';

const AVAILABILITY_ENDPOINT = '/api/availabilities';

const availabilityService = {
    /**
     * Récupère toutes les disponibilités d'un utilisateur
     */
    async getAvailabilitiesByUser(userId: number | string): Promise<Availability[]> {
        try {
            const response: any = await fetchWrapper.get(
                `${AVAILABILITY_ENDPOINT}?user=/api/users/${userId}`
            );
            return response['member'] || [];
        } catch (error) {
            console.error('Erreur lors de la récupération des disponibilités:', error);
            throw error;
        }
    },

    /**
     * Récupère une disponibilité par son ID
     */
    async getAvailability(id: string): Promise<Availability> {
        try {
            return await fetchWrapper.get(`${AVAILABILITY_ENDPOINT}/${id}`);
        } catch (error) {
            console.error('Erreur lors de la récupération de la disponibilité:', error);
            throw error;
        }
    },

    /**
     * Crée une nouvelle disponibilité
     */
    async postAvailability(availability: Partial<Availability>): Promise<Availability> {
        try {
            return await fetchWrapper.post(AVAILABILITY_ENDPOINT, availability);
        } catch (error) {
            console.error('Erreur lors de la création de la disponibilité:', error);
            throw error;
        }
    },

    /**
     * Met à jour une disponibilité
     */
    async putAvailability(id: string, availability: Partial<Availability>): Promise<Availability> {
        try {
            return await fetchWrapper.put(`${AVAILABILITY_ENDPOINT}/${id}`, availability);
        } catch (error) {
            console.error('Erreur lors de la mise à jour de la disponibilité:', error);
            throw error;
        }
    },

    /**
     * Supprime une disponibilité
     */
    async deleteAvailability(id: string): Promise<void> {
        try {
            await fetchWrapper.delete(`${AVAILABILITY_ENDPOINT}/${id}`);
        } catch (error) {
            console.error('Erreur lors de la suppression de la disponibilité:', error);
            throw error;
        }
    },

    /**
     * Récupère les disponibilités pour une période donnée
     */
    async getAvailabilitiesByDateRange(
        userId: number | string,
        startDate: string,
        endDate: string
    ): Promise<Availability[]> {
        try {
            const response: any = await fetchWrapper.get(
                `${AVAILABILITY_ENDPOINT}?user=${userId}&startDate[after]=${startDate}&endDate[before]=${endDate}`
            );
            return response['member'] || [];
        } catch (error) {
            console.error('Erreur lors de la récupération des disponibilités:', error);
            throw error;
        }
    },

    /**
     * Récupère les disponibilités avec pagination
     */
    async getAvailabilitiesByUserPaginated(
        userId: number | string,
        page: number = 1,
        itemsPerPage: number = 10
    ): Promise<{ data: Availability[]; totalItems: number; totalPages: number }> {
        try {
            const response: any = await fetchWrapper.get(
                `${AVAILABILITY_ENDPOINT}?user=/api/users/${userId}&page=${page}&itemsPerPage=${itemsPerPage}`
            );
            return {
                data: response['member'] || [],
                totalItems: response['totalItems'] || 0,
                totalPages: Math.ceil((response['totalItems'] || 0) / itemsPerPage)
            };
        } catch (error) {
            console.error('Erreur lors de la récupération des disponibilités:', error);
            throw error;
        }
    }
};

export default availabilityService;
