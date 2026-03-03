import React from 'react';
import { AvailabilityStatus } from '../../models/Availability';

interface AddAvailabilityFormProps {
  newAvailability: {
    startDate?: string;
    endDate?: string;
    status: AvailabilityStatus;
    notes?: string;
  };
  onAvailabilityChange: (field: string, value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

const AddAvailabilityForm: React.FC<AddAvailabilityFormProps> = ({
  newAvailability,
  onAvailabilityChange,
  onSubmit,
  onCancel
}) => {
  return (
    <div className="mb-6 p-6 bg-dark/50 rounded-xl border-2 border-primary">
      <h3 className="text-lg font-semibold text-white mb-4">
        Ajouter une période de disponibilité
      </h3>
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="start-date" className="block text-sm font-medium text-gray-300 mb-2">
              Date de début
            </label>
            <input
              id="start-date"
              type="date"
              value={newAvailability.startDate || ''}
              onChange={(e) => onAvailabilityChange('startDate', e.target.value)}
              className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
          <div>
            <label htmlFor="end-date" className="block text-sm font-medium text-gray-300 mb-2">
              Date de fin
            </label>
            <input
              id="end-date"
              type="date"
              value={newAvailability.endDate || ''}
              onChange={(e) => onAvailabilityChange('endDate', e.target.value)}
              className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-300 mb-2">
            Statut
          </label>
          <select
            id="status"
            value={newAvailability.status}
            onChange={(e) => onAvailabilityChange('status', e.target.value)}
            className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          >
            <option value={AvailabilityStatus.AVAILABLE}>Disponible</option>
            <option value={AvailabilityStatus.BUSY}>Occupé</option>
            <option value={AvailabilityStatus.MAYBE}>Peut-être</option>
          </select>
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-300 mb-2">
            Notes (optionnel)
          </label>
          <textarea
            id="notes"
            value={newAvailability.notes || ''}
            onChange={(e) => onAvailabilityChange('notes', e.target.value)}
            rows={3}
            placeholder="Ajoutez des notes sur votre disponibilité..."
            className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={onSubmit}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-dark font-bold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Ajouter la disponibilité
          </button>
          <button
            onClick={onCancel}
            className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-all duration-300"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAvailabilityForm;
