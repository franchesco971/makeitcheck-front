import React from 'react';
import Link from '../../../../models/Link';
import SocialNetwork from '../../../../models/socialNetwork';

interface ProfileLinksProps {
    links: Link[];
    socialNetworks: SocialNetwork[];
    isEditing: boolean;
    onChangeLink: (id: string, value: string) => void;
    onSubmitLink: (link: Link) => void;
}

const ProfileLinks: React.FC<ProfileLinksProps> = ({
    links,
    socialNetworks,
    isEditing,
    onChangeLink,
    onSubmitLink
}) => {
    if (!links || links.length === 0) {
        return null;
    }

    return (
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary/20 p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-primary-dark rounded-full mr-3"></span>
                Liens sociaux
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {links.map((link) => (
                    <div
                        key={link.id}
                        className="bg-dark/50 rounded-xl p-6 border border-gray-700 hover:border-primary transition-all duration-300"
                    >
                        <h3 className="text-lg font-semibold text-primary mb-3">
                            {link.socialNetwork?.label}
                        </h3>
                        {isEditing ? (
                            <div className="flex gap-2">
                                <input
                                    type="url"
                                    value={link.url || ''}
                                    onChange={(e) => onChangeLink(link.id, e.target.value)}
                                    className="flex-1 px-4 py-2 bg-dark/50 border border-gray-700 rounded-lg text-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                    placeholder="https://..."
                                />
                                <button
                                    onClick={() => onSubmitLink(link)}
                                    className="px-4 py-2 bg-primary rounded-lg text-dark font-semibold hover:bg-primary-dark transition-all"
                                    title="Enregistrer"
                                >
                                    ✓
                                </button>
                            </div>
                        ) : (
                            <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-primary transition-colors break-all"
                            >
                                {link.url}
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProfileLinks;
