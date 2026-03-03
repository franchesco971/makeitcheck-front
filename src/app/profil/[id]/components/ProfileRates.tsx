import React from 'react';
import Rate from '../../../../models/Rate';
import Benefit from '../../../../models/Benefit';

interface ProfileRatesProps {
    rates: Rate[];
    benefits: Benefit[];
    isEditing: boolean;
    isOwnProfile: boolean;
    showAddRate: boolean;
    newRate: Partial<Rate>;
    onRateChange: (rateId: string, field: 'hourRate' | 'dayRate', value: string) => void;
    onSaveRate: (rateId: string) => void;
    onToggleAddRate: () => void;
    onNewRateChange: (field: 'benefit' | 'hourRate' | 'dayRate', value: string) => void;
    onAddRate: () => void;
    getAvailableBenefits: () => Benefit[];
}

const ProfileRates: React.FC<ProfileRatesProps> = ({
    rates,
    benefits,
    isEditing,
    isOwnProfile,
    showAddRate,
    newRate,
    onRateChange,
    onSaveRate,
    onToggleAddRate,
    onNewRateChange,
    onAddRate,
    getAvailableBenefits
}) => {
    if (!rates || rates.length === 0) {
        return isOwnProfile && isEditing ? (
            <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-orange-500/20 p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                    <span className="w-2 h-8 bg-gradient-to-b from-orange-500 to-orange-600 rounded-full mr-3"></span>
                    Tarifs
                </h2>
                <p className="text-gray-400 mb-4">Aucun tarif défini pour le moment.</p>
                {!showAddRate ? (
                    <button
                        onClick={onToggleAddRate}
                        className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                        Ajouter un tarif
                    </button>
                ) : (
                    <div className="bg-dark/50 rounded-xl p-6 border border-orange-500/30">
                        <h3 className="text-lg font-semibold text-white mb-4">Ajouter un nouveau tarif</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-2">
                                    Prestation
                                </label>
                                <select
                                    value={newRate.benefit?.id || ''}
                                    onChange={(e) => {
                                        onNewRateChange('benefit', e.target.value);
                                    }}
                                    className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                                >
                                    <option value="">Sélectionner...</option>
                                    {getAvailableBenefits().map(benefit => (
                                        <option key={benefit.id} value={benefit.id}>
                                            {benefit.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-2">
                                    Tarif horaire (€)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={newRate.hourRate || ''}
                                    onChange={(e) => onNewRateChange('hourRate', e.target.value)}
                                    className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                                    placeholder="0.00"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-300 mb-2">
                                    Tarif journalier (€)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={newRate.dayRate || ''}
                                    onChange={(e) => onNewRateChange('dayRate', e.target.value)}
                                    className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>
                        <div className="flex gap-4 mt-4">
                            <button
                                onClick={onAddRate}
                                disabled={!newRate.benefit || (!newRate.hourRate && !newRate.dayRate)}
                                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Ajouter
                            </button>
                            <button
                                onClick={onToggleAddRate}
                                className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-all duration-300"
                            >
                                Annuler
                            </button>
                        </div>
                    </div>
                )}
            </div>
        ) : null;
    }

    return (
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-orange-500/20 p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-2 h-8 bg-gradient-to-b from-orange-500 to-orange-600 rounded-full mr-3"></span>
                Tarifs
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {rates.map((rate) => (
                    <div
                        key={rate.id}
                        className="bg-dark/50 rounded-xl p-6 border border-orange-500/30 hover:border-orange-500 transition-all duration-300"
                    >
                        <h3 className="text-lg font-semibold text-orange-500 mb-4">
                            {rate.benefit?.label}
                        </h3>
                        <div className="space-y-3">
                            <div>
                                <label className="block text-sm font-semibold text-gray-400 mb-1">
                                    Tarif horaire
                                </label>
                                {isEditing && isOwnProfile ? (
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={rate.hourRate || ''}
                                            onChange={(e) => onRateChange(rate.id, 'hourRate', e.target.value)}
                                            className="flex-1 px-3 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                                            placeholder="0.00"
                                        />
                                        <button
                                            onClick={() => onSaveRate(rate.id)}
                                            className="px-3 py-2 bg-orange-500 rounded-lg text-white hover:bg-orange-600 transition-all"
                                            title="Enregistrer"
                                        >
                                            ✓
                                        </button>
                                    </div>
                                ) : (
                                    <p className="text-2xl font-bold text-white">
                                        {rate.hourRate ? `${Number(rate.hourRate).toFixed(2)} €` : 'Non défini'}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-400 mb-1">
                                    Tarif journalier
                                </label>
                                {isEditing && isOwnProfile ? (
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={rate.dayRate || ''}
                                            onChange={(e) => onRateChange(rate.id, 'dayRate', e.target.value)}
                                            className="flex-1 px-3 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                                            placeholder="0.00"
                                        />
                                        <button
                                            onClick={() => onSaveRate(rate.id)}
                                            className="px-3 py-2 bg-orange-500 rounded-lg text-white hover:bg-orange-600 transition-all"
                                            title="Enregistrer"
                                        >
                                            ✓
                                        </button>
                                    </div>
                                ) : (
                                    <p className="text-2xl font-bold text-white">
                                        {rate.dayRate ? `${Number(rate.dayRate).toFixed(2)} €` : 'Non défini'}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Formulaire d'ajout de tarif */}
            {isOwnProfile && isEditing && (
                <>
                    {!showAddRate ? (
                        <button
                            onClick={onToggleAddRate}
                            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            Ajouter un tarif
                        </button>
                    ) : (
                        <div className="bg-dark/50 rounded-xl p-6 border border-orange-500/30">
                            <h3 className="text-lg font-semibold text-white mb-4">Ajouter un nouveau tarif</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                                        Prestation
                                    </label>
                                    <select
                                        value={newRate.benefit?.id || ''}
                                        onChange={(e) => {
                                            onNewRateChange('benefit', e.target.value);
                                        }}
                                        className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                                    >
                                        <option value="">Sélectionner...</option>
                                        {getAvailableBenefits().map(benefit => (
                                            <option key={benefit.id} value={benefit.id}>
                                                {benefit.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                                        Tarif horaire (€)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={newRate.hourRate || ''}
                                        onChange={(e) => onNewRateChange('hourRate', e.target.value)}
                                        className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-300 mb-2">
                                        Tarif journalier (€)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={newRate.dayRate || ''}
                                        onChange={(e) => onNewRateChange('dayRate', e.target.value)}
                                        className="w-full px-4 py-3 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-4 mt-4">
                                <button
                                    onClick={onAddRate}
                                    disabled={!newRate.benefit || (!newRate.hourRate && !newRate.dayRate)}
                                    className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Ajouter
                                </button>
                                <button
                                    onClick={onToggleAddRate}
                                    className="px-6 py-3 bg-gray-700 rounded-lg text-white font-semibold hover:bg-gray-600 transition-all duration-300"
                                >
                                    Annuler
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default ProfileRates;
