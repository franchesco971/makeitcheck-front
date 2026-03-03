import React from 'react'
import FrenchRegion from '@/models/FrenchRegion'
import FrenchDepartment from '@/models/FrenchDepartment'

interface StepTwoProps {
  formData: {
    address: string
    city: string
    zipcode: string
    frenchDepartment: FrenchDepartment | null
  }
  regions: FrenchRegion[]
  departments: FrenchDepartment[]
  selectedRegion: FrenchRegion | null
  errors: Record<string, string>
  onChange: (updates: Partial<StepTwoProps['formData']>) => void
  onRegionChange: (regionId: string) => void
}

const StepTwo: React.FC<StepTwoProps> = ({
  formData,
  regions,
  departments,
  selectedRegion,
  errors,
  onChange,
  onRegionChange,
}) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white mb-6">Localisation</h2>

      {/* Adresse */}
      <div>
        <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-2">
          Adresse
        </label>
        <input
          id="address"
          type="text"
          value={formData.address}
          onChange={(e) => onChange({ address: e.target.value })}
          className="w-full px-4 py-3 bg-dark/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          placeholder="Numéro et nom de rue"
        />
      </div>

      {/* Ville */}
      <div>
        <label htmlFor="city" className="block text-sm font-medium text-gray-300 mb-2">
          Ville
        </label>
        <input
          id="city"
          type="text"
          value={formData.city}
          onChange={(e) => onChange({ city: e.target.value })}
          className="w-full px-4 py-3 bg-dark/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          placeholder="Nom de la ville"
        />
      </div>

      {/* Code postal */}
      <div>
        <label htmlFor="zipcode" className="block text-sm font-medium text-gray-300 mb-2">
          Code postal
        </label>
        <input
          id="zipcode"
          type="text"
          value={formData.zipcode}
          onChange={(e) => onChange({ zipcode: e.target.value })}
          className="w-full px-4 py-3 bg-dark/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          placeholder="Code postal"
        />
      </div>

      {/* Pays */}
      <div>
        <label htmlFor="country" className="block text-sm font-medium text-gray-300 mb-2">
          Pays
        </label>
        <input
          id="country"
          type="text"
          value="France"
          disabled
          className="w-full px-4 py-3 bg-dark/30 border border-gray-600 rounded-lg text-gray-500 cursor-not-allowed"
        />
      </div>

      {/* Région */}
      <div>
        <label htmlFor="region" className="block text-sm font-medium text-gray-300 mb-2">
          Région <span className="text-red-500">*</span>
        </label>
        <select
          id="region"
          value={selectedRegion?.id || ''}
          onChange={(e) => onRegionChange(e.target.value)}
          className={`w-full px-4 py-3 bg-dark/50 border ${errors.location ? 'border-red-500' : 'border-gray-600'} rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
        >
          <option value="">Sélectionner une région</option>
          {regions.map((region) => (
            <option key={region.id} value={region.id}>
              {region.label}
            </option>
          ))}
        </select>
      </div>

      {/* Département */}
      {selectedRegion && (
        <div>
          <label htmlFor="department" className="block text-sm font-medium text-gray-300 mb-2">
            Département <span className="text-red-500">*</span>
          </label>
          <select
            id="department"
            value={formData.frenchDepartment?.id || ''}
            onChange={(e) => {
              const department = departments.find(d => d.id === e.target.value)
              if (department && selectedRegion) {
                department.region = selectedRegion
              }
              onChange({ frenchDepartment: department || null })
            }}
            className={`w-full px-4 py-3 bg-dark/50 border ${errors.location ? 'border-red-500' : 'border-gray-600'} rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
          >
            <option value="">Sélectionner un département</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.label}
              </option>
            ))}
          </select>
          {errors.location && <p className="mt-1 text-sm text-red-500">{errors.location}</p>}
        </div>
      )}
    </div>
  )
}

export default StepTwo
