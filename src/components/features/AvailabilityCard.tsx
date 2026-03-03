import React from 'react';
import Availability, { AvailabilityStatus } from '../../models/Availability';

interface AvailabilityCardProps {
  availability: Availability;
  isEditing?: boolean;
  isOwnProfile?: boolean;
  onUpdateStatus?: (availability: Availability, newStatus: AvailabilityStatus) => void;
  onDelete?: (id: string) => void;
}

const AvailabilityCard: React.FC<AvailabilityCardProps> = ({
  availability,
  isEditing = false,
  isOwnProfile = false,
  onUpdateStatus,
  onDelete
}) => {
  const getStatusColor = (status: AvailabilityStatus) => {
    switch (status) {
      case AvailabilityStatus.AVAILABLE:
        return 'bg-green-500/20 text-green-400 border-green-500';
      case AvailabilityStatus.BUSY:
        return 'bg-red-500/20 text-red-400 border-red-500';
      case AvailabilityStatus.MAYBE:
        return 'bg-orange-500/20 text-orange-400 border-orange-500';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500';
    }
  };

  const getStatusLabel = (status: AvailabilityStatus) => {
    switch (status) {
      case AvailabilityStatus.AVAILABLE:
        return 'Disponible';
      case AvailabilityStatus.BUSY:
        return 'Occupé';
      case AvailabilityStatus.MAYBE:
        return 'Peut-être';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="p-6 bg-dark/50 rounded-xl border border-gray-700 hover:border-primary/50 transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold border-2 ${getStatusColor(availability.status)}`}>
              {getStatusLabel(availability.status)}
            </span>
            <div className="flex items-center text-gray-300 gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-medium">
                {formatDate(availability.startDate)} → {formatDate(availability.endDate)}
              </span>
            </div>
          </div>
          
          {availability.notes && (
            <p className="text-gray-400 text-sm mt-3 italic pl-4 border-l-2 border-primary/30">
              {availability.notes}
            </p>
          )}
        </div>

        {isEditing && isOwnProfile && onUpdateStatus && onDelete && (
          <div className="flex items-center gap-3 ml-4">
            <select
              value={availability.status}
              onChange={(e) => onUpdateStatus(availability, e.target.value as AvailabilityStatus)}
              className="px-3 py-2 bg-dark border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            >
              <option value={AvailabilityStatus.AVAILABLE}>Disponible</option>
              <option value={AvailabilityStatus.BUSY}>Occupé</option>
              <option value={AvailabilityStatus.MAYBE}>Peut-être</option>
            </select>
            <button
              onClick={() => onDelete(availability.id)}
              className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-300"
              title="Supprimer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AvailabilityCard;
