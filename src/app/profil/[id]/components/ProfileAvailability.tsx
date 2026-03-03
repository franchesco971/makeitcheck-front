'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Availability, { AvailabilityStatus } from '../../../../models/Availability';
import availabilityService from '../../../../services/availability.service';
import AvailabilityCard from '../../../../components/features/AvailabilityCard';
import AddAvailabilityForm from '../../../../components/features/AddAvailabilityForm';
import Utils from '../../../../services/utils';
import { toast } from 'sonner';

interface ProfileAvailabilityProps {
    userId: number;
    isEditing: boolean;
    isOwnProfile: boolean;
    onEditComplete?: () => void;
}

const ProfileAvailability: React.FC<ProfileAvailabilityProps> = ({
    userId,
    isEditing,
    isOwnProfile,
    onEditComplete
}) => {
    const router = useRouter();
    const [availabilities, setAvailabilities] = useState<Availability[]>([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newAvailability, setNewAvailability] = useState<Partial<Availability>>({
        startDate: '',
        endDate: '',
        status: AvailabilityStatus.AVAILABLE,
        notes: ''
    });
    const [loading, setLoading] = useState(true);
    
    const MAX_DISPLAY = 5;

    useEffect(() => {
        loadAvailabilities();
    }, [userId]);

    const loadAvailabilities = async () => {
        try {
            setLoading(true);
            const data = await availabilityService.getAvailabilitiesByUser(userId);
            setAvailabilities(data);
        } catch (error) {
            console.error('Erreur lors du chargement des disponibilités:', error);
            toast.error('Erreur lors du chargement des disponibilités');
        } finally {
            setLoading(false);
        }
    };

    const handleAddAvailability = async () => {
        if (!newAvailability.startDate || !newAvailability.endDate) {
            toast.error('Veuillez renseigner les dates de début et de fin');
            return;
        }

        if (new Date(newAvailability.startDate) > new Date(newAvailability.endDate)) {
            toast.error('La date de début doit être antérieure à la date de fin');
            return;
        }

        try {
            const created = await availabilityService.postAvailability({
                ...newAvailability,
                user: Utils.getColApiRessourceName('user', userId.toString())
            });
            
            setAvailabilities([...availabilities, created]);
            setNewAvailability({
                startDate: '',
                endDate: '',
                status: AvailabilityStatus.AVAILABLE,
                notes: ''
            });
            setShowAddForm(false);
            toast.success('Disponibilité ajoutée avec succès !');
            
            if (onEditComplete) {
                onEditComplete();
            }
        } catch (error) {
            console.error('Erreur lors de l\'ajout de la disponibilité:', error);
            toast.error('Erreur lors de l\'ajout de la disponibilité');
        }
    };

    const handleAvailabilityChange = (field: string, value: string) => {
        setNewAvailability({ ...newAvailability, [field]: value });
    };

    const handleCancelAdd = () => {
        setShowAddForm(false);
        setNewAvailability({
            startDate: '',
            endDate: '',
            status: AvailabilityStatus.AVAILABLE,
            notes: ''
        });
    };

    const handleDeleteAvailability = async (id: string) => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette disponibilité ?')) {
            return;
        }

        try {
            await availabilityService.deleteAvailability(id);
            setAvailabilities(availabilities.filter(a => a.id !== id));
            toast.success('Disponibilité supprimée avec succès !');
        } catch (error) {
            console.error('Erreur lors de la suppression:', error);
            toast.error('Erreur lors de la suppression de la disponibilité');
        }
    };

    const handleUpdateStatus = async (availability: Availability, newStatus: AvailabilityStatus) => {
        try {
            const updated = await availabilityService.putAvailability(availability.id, {
                status: newStatus
            });
            
            setAvailabilities(availabilities.map(a => 
                a.id === availability.id ? updated : a
            ));
            toast.success('Statut mis à jour avec succès !');
        } catch (error) {
            console.error('Erreur lors de la mise à jour:', error);
            toast.error('Erreur lors de la mise à jour du statut');
        }
    };

    const displayedAvailabilities = availabilities.slice(0, MAX_DISPLAY);
    const hasMore = availabilities.length > MAX_DISPLAY;

    if (loading) {
        return (
            <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary/20 p-8">
                <div className="text-white text-center">Chargement des disponibilités...</div>
            </div>
        );
    }

    return (
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary/20 p-8">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                    <span className="w-2 h-8 bg-gradient-to-b from-primary to-primary-dark rounded-full mr-3" />
                    Disponibilités
                </h2>
                {isEditing && isOwnProfile && (
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-dark font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                        {showAddForm ? 'Annuler' : 'Ajouter'}
                    </button>
                )}
            </div>

            {/* Formulaire d'ajout */}
            {showAddForm && (
                <AddAvailabilityForm
                    newAvailability={{
                        startDate: newAvailability.startDate,
                        endDate: newAvailability.endDate,
                        status: newAvailability.status || AvailabilityStatus.AVAILABLE,
                        notes: newAvailability.notes
                    }}
                    onAvailabilityChange={handleAvailabilityChange}
                    onSubmit={handleAddAvailability}
                    onCancel={handleCancelAdd}
                />
            )}

            {/* Liste des disponibilités */}
            {availabilities.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                    <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-lg font-semibold mb-2">Aucune disponibilité déclarée</p>
                    {isOwnProfile && (
                        <p className="text-sm">Ajoutez vos disponibilités pour que les autres utilisateurs sachent quand vous êtes disponible</p>
                    )}
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-4">
                        {displayedAvailabilities.map((availability) => (
                            <AvailabilityCard
                                key={availability.id}
                                availability={availability}
                                isEditing={isEditing}
                                isOwnProfile={isOwnProfile}
                                onUpdateStatus={handleUpdateStatus}
                                onDelete={handleDeleteAvailability}
                            />
                        ))}
                    </div>

                    {hasMore && (
                        <div className="mt-6 text-center">
                            <button
                                onClick={() => router.push(`/profil/${userId}/disponibilites`)}
                                className="px-8 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-dark font-bold shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2"
                            >
                                Voir toutes les disponibilités ({availabilities.length})
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default ProfileAvailability;
