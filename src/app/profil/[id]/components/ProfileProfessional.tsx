import React from 'react';

interface ProfileProfessionalProps {
    isProfessional: boolean;
    siret?: string;
    isEditing: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ProfileProfessional: React.FC<ProfileProfessionalProps> = ({
    isProfessional,
    siret,
    isEditing,
    onChange
}) => {
    // Ne rien afficher si l'utilisateur n'est pas un professionnel
    if (!isProfessional) {
        return null;
    }

    const formatSiret = (value?: string): string => {
        if (!value) return 'Non renseigné';
        // Formater le SIRET : 123 456 789 01234
        return value.replace(/(\d{3})(\d{3})(\d{3})(\d{5})/, '$1 $2 $3 $4');
    };

    return (
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary/20 overflow-hidden">
            {/* En-tête */}
            <div className="bg-gradient-to-r from-primary/10 to-primary-dark/10 px-8 py-6 border-b border-primary/20">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/20 rounded-lg">
                        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">Informations professionnelles</h2>
                        <p className="text-sm text-gray-400 mt-1">Données légales de l'entreprise</p>
                    </div>
                </div>
            </div>

            {/* Contenu */}
            <div className="p-8">
                <div className="space-y-6">
                    {/* Badge professionnel */}
                    <div className="flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                        <svg className="w-6 h-6 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <div>
                            <p className="text-white font-semibold">Compte professionnel vérifié</p>
                            <p className="text-sm text-gray-400">Ce compte est enregistré comme professionnel</p>
                        </div>
                    </div>

                    {/* SIRET */}
                    <div>
                        <label htmlFor="siret" className="block text-sm font-semibold text-gray-300 mb-3">
                            Numéro SIRET
                        </label>
                        {isEditing ? (
                            <div>
                                <input
                                    type="text"
                                    name="siret"
                                    id="siret"
                                    value={siret || ''}
                                    onChange={onChange}
                                    placeholder="123 456 789 01234"
                                    maxLength={17}
                                    className="w-full px-4 py-3 bg-dark/50 border border-gray-600 rounded-lg text-white 
                                    placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 
                                    focus:border-primary transition-all"
                                />
                                <p className="mt-2 text-xs text-gray-400 flex items-center gap-1">
                                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Le SIRET doit contenir 14 chiffres
                                </p>
                            </div>
                        ) : (
                            <div className="flex items-start gap-3 p-4 bg-dark/30 border border-gray-700/50 rounded-lg">
                                <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                                </svg>
                                <div className="flex-1">
                                    <p className="text-white font-mono text-lg">{formatSiret(siret)}</p>
                                    {!siret && (
                                        <p className="text-sm text-gray-500 mt-1">Le numéro SIRET n'a pas été renseigné</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Informations complémentaires */}
                    {siret && !isEditing && (
                        <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                            <div className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div>
                                    <p className="text-sm text-blue-300 font-medium mb-1">À propos du SIRET</p>
                                    <p className="text-xs text-blue-300/70">
                                        Le numéro SIRET identifie géographiquement l'établissement d'une entreprise ou d'un organisme. 
                                        Il comporte 14 chiffres.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileProfessional;
