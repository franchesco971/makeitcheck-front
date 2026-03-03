import React from 'react';
import User from '../../../../models/user';
import Job from '../../../../models/Job';

interface ProfileInfoProps {
    user: User;
    jobs: Job[];
    isEditing: boolean;
    errors: { [key: string]: string };
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onChangeSelect: (name: string, value: string) => void;
}

const ProfileInfo: React.FC<ProfileInfoProps> = ({
    user,
    jobs,
    isEditing,
    errors,
    onChange,
    onChangeSelect
}) => {
    return (
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary/20 p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-primary-dark rounded-full mr-3"></span>
                Informations personnelles
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Prénom */}
                <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Prénom</label>
                    {isEditing ? (
                        <input
                            type="text"
                            name="firstName"
                            value={user.firstName || ''}
                            onChange={onChange}
                            className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    ) : (
                        <p className="text-white text-lg">{user.firstName}</p>
                    )}
                    {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                </div>

                {/* Nom */}
                <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Nom</label>
                    {isEditing ? (
                        <input
                            type="text"
                            name="lastName"
                            value={user.lastName || ''}
                            onChange={onChange}
                            className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    ) : (
                        <p className="text-white text-lg">{user.lastName}</p>
                    )}
                    {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
                    {isEditing ? (
                        <input
                            type="email"
                            name="email"
                            value={user.email || ''}
                            onChange={onChange}
                            className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    ) : (
                        <p className="text-white text-lg">{user.email}</p>
                    )}
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                {/* Téléphone */}
                <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Téléphone</label>
                    {isEditing ? (
                        <input
                            type="tel"
                            name="phoneNumber"
                            value={user.phoneNumber || ''}
                            onChange={onChange}
                            className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    ) : (
                        <p className="text-white text-lg">{user.phoneNumber || 'Non renseigné'}</p>
                    )}
                </div>

                {/* Métier */}
                <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Métier</label>
                    {isEditing ? (
                        <select
                            name="job"
                            value={user.job?.id || ''}
                            onChange={(e) => onChangeSelect('job', e.target.value)}
                            className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        >
                            <option value="">Sélectionner un métier</option>
                            {jobs.map(job => (
                                <option key={job.id} value={job.id}>
                                    {job.label}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <p className="text-white text-lg">{user.job?.label || 'Non renseigné'}</p>
                    )}
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Description</label>
                    {isEditing ? (
                        <textarea
                            name="description"
                            value={user.description || ''}
                            onChange={onChange}
                            rows={4}
                            className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                            placeholder="Parlez-nous de vous..."
                        />
                    ) : (
                        <p className="text-white text-lg">{user.description || 'Aucune description renseignée'}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileInfo;
