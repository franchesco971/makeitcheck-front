import React from 'react';
import User from '../../../../models/user';

interface ProfileHeaderProps {
    user: User;
    isOwnProfile: boolean;
    isEditing: boolean;
    onEdit: () => void;
    onSave: () => void;
    onCancel: () => void;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
    user,
    isOwnProfile,
    isEditing,
    onEdit,
    onSave,
    onCancel
}) => {
    return (
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary/20 overflow-hidden">
            {/* En-tête avec avatar et infos principales */}
            <div className="relative h-48 bg-gradient-to-r from-primary/20 to-primary-dark/20">
                <div className="absolute -bottom-16 left-8">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary to-primary-dark flex items-center justify-center text-4xl font-bold text-dark shadow-lg">
                        {user.firstName?.[0]}{user.lastName?.[0]}
                    </div>
                </div>
            </div>

            <div className="pt-20 px-8 pb-8">
                {/* Informations principales */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-white mb-2">
                            {user.firstName} {user.lastName}
                        </h1>
                        <p className="text-xl text-primary mb-2">{user.job?.label}</p>
                        <p className="text-gray-400">{user.email}</p>
                    </div>

                    {isOwnProfile && (
                        <div className="mt-4 md:mt-0 flex gap-4">
                            {isEditing ? (
                                <>
                                    <button
                                        onClick={onSave}
                                        className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-dark font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                                    >
                                        Enregistrer
                                    </button>
                                    <button
                                        onClick={onCancel}
                                        className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-all duration-300"
                                    >
                                        Annuler
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={onEdit}
                                    className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark rounded-lg text-dark font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                                >
                                    Modifier le profil
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileHeader;
