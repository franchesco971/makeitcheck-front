'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Availability, { AvailabilityStatus } from '../../../../models/Availability';
import availabilityService from '../../../../services/availability.service';
import AvailabilityCard from '../../../../components/features/AvailabilityCard';
import Pagination from '../../../../components/ui/Pagination';
import authService from '../../../../services/auth.service';
import { toast } from 'sonner';

const AvailabilitiesPage: React.FC = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [availabilities, setAvailabilities] = useState<Availability[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const userId = params?.id ? Number.parseInt(params.id) : 0;
  const currentUser = authService.getCurrentUser();
  const isOwnProfile = currentUser && currentUser.id === userId;
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    loadAvailabilities(currentPage);
  }, [currentPage, userId]);

  const loadAvailabilities = async (page: number) => {
    try {
      setLoading(true);
      const { data, totalItems, totalPages } = await availabilityService.getAvailabilitiesByUserPaginated(
        userId,
        page,
        ITEMS_PER_PAGE
      );
      setAvailabilities(data);
      setTotalItems(totalItems);
      setTotalPages(totalPages);
    } catch (error) {
      console.error('Erreur lors du chargement des disponibilités:', error);
      toast.error('Erreur lors du chargement des disponibilités');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette disponibilité ?')) {
      return;
    }

    try {
      await availabilityService.deleteAvailability(id);
      await loadAvailabilities(currentPage);
      toast.success('Disponibilité supprimée avec succès !');
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      toast.error('Erreur lors de la suppression de la disponibilité');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark to-dark-light py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push(`/profil/${userId}`)}
            className="inline-flex items-center gap-2 text-gray-300 hover:text-primary transition-colors mb-6"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour au profil
          </button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                <span className="w-3 h-10 bg-gradient-to-b from-primary to-primary-dark rounded-full" />
                Toutes les disponibilités
              </h1>
              <p className="text-gray-400 mt-2">
                {totalItems} disponibilité{totalItems > 1 ? 's' : ''} au total
              </p>
            </div>

            {isOwnProfile && (
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`px-6 py-3 rounded-lg font-bold shadow-lg transition-all duration-300 ${
                  isEditing
                    ? 'bg-gray-700 text-white hover:bg-gray-600'
                    : 'bg-gradient-to-r from-primary to-primary-dark text-dark hover:shadow-xl'
                }`}
              >
                {isEditing ? 'Terminer' : 'Modifier'}
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary/20 p-8">
          {loading && (
            <div className="text-center py-12 text-white">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
              <p>Chargement des disponibilités...</p>
            </div>
          )}

          {!loading && availabilities.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-lg font-semibold mb-2">Aucune disponibilité pour le moment</p>
              {isOwnProfile && (
                <p className="text-sm">Retournez au profil pour ajouter vos disponibilités</p>
              )}
            </div>
          )}

          {!loading && availabilities.length > 0 && (
            <>
              <div className="grid grid-cols-1 gap-4">
                {availabilities.map((availability) => (
                  <AvailabilityCard
                    key={availability.id}
                    availability={availability}
                    isEditing={isEditing}
                    isOwnProfile={!!isOwnProfile}
                    onUpdateStatus={handleUpdateStatus}
                    onDelete={handleDelete}
                  />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AvailabilitiesPage;
