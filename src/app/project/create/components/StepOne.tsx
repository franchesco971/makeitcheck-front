import React from 'react'
import Event from '@/models/Event'

interface StepOneProps {
  formData: {
    title: string
    event: Event | null
    deadlineDate: string
    startDate: string
    endDate: string
    description: string
    transportFree: boolean
  }
  events: Event[]
  errors: Record<string, string>
  onChange: (updates: Partial<StepOneProps['formData']>) => void
}

const StepOne: React.FC<StepOneProps> = ({ formData, events, errors, onChange }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-6">Informations générales</h2>

      {/* Titre */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Titre <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className={`w-full px-4 py-3 bg-dark/50 border ${errors.title ? 'border-red-500' : 'border-gray-600'} rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
          placeholder="Titre du projet"
        />
        {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
      </div>

      {/* Type d'événement */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Type d'événement <span className="text-red-500">*</span>
        </label>
        <select
          value={formData.event?.id || ''}
          onChange={(e) => {
            const selectedEvent = events.find(ev => String(ev.id) === e.target.value)
            onChange({ event: selectedEvent || null })
          }}
          className={`w-full px-4 py-3 bg-dark/50 border ${errors.event ? 'border-red-500' : 'border-gray-600'} rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all [&>option]:text-black [&>option]:bg-white`}
        >
          <option value="">Sélectionner un type d'événement</option>
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.label}
            </option>
          ))}
        </select>
        {errors.event && <p className="mt-1 text-sm text-red-500">{errors.event}</p>}
        {formData.event && (
          <p className="mt-2 text-sm text-primary">
            ✓ Sélectionné : {formData.event.label}
          </p>
        )}
      </div>

      {/* Deadline */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Date limite (deadline) <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          value={formData.deadlineDate}
          onChange={(e) => onChange({ deadlineDate: e.target.value })}
          className={`w-full px-4 py-3 bg-dark/50 border ${errors.deadlineDate ? 'border-red-500' : 'border-gray-600'} rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
        />
        {errors.deadlineDate && <p className="mt-1 text-sm text-red-500">{errors.deadlineDate}</p>}
      </div>

      {/* Dates du projet */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Date de début <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) => onChange({ startDate: e.target.value })}
            className={`w-full px-4 py-3 bg-dark/50 border ${errors.startDate ? 'border-red-500' : 'border-gray-600'} rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
          />
          {errors.startDate && <p className="mt-1 text-sm text-red-500">{errors.startDate}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Date de fin <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.endDate}
            onChange={(e) => onChange({ endDate: e.target.value })}
            className={`w-full px-4 py-3 bg-dark/50 border ${errors.endDate ? 'border-red-500' : 'border-gray-600'} rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
          />
          {errors.endDate && <p className="mt-1 text-sm text-red-500">{errors.endDate}</p>}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => onChange({ description: e.target.value })}
          rows={5}
          className={`w-full px-4 py-3 bg-dark/50 border ${errors.description ? 'border-red-500' : 'border-gray-600'} rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none`}
          placeholder="Décrivez votre projet..."
        />
        {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description}</p>}
      </div>

      {/* Transport gratuit */}
      <div className="flex items-center">
        <input
          type="checkbox"
          id="transportFree"
          checked={formData.transportFree}
          onChange={(e) => onChange({ transportFree: e.target.checked })}
          className="w-5 h-5 bg-dark/50 border-gray-600 rounded text-primary focus:ring-2 focus:ring-primary focus:ring-offset-0"
        />
        <label htmlFor="transportFree" className="ml-3 text-gray-300">
          Transport gratuit
        </label>
      </div>
    </div>
  )
}

export default StepOne
