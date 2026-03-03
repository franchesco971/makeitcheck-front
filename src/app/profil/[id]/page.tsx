'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import authService from '../../../services/auth.service';
import jobService from '../../../services/job.service';
import socialNetworksService from '../../../services/socialNetworks.service';
import UserService from '../../../services/User.service';
import linkService from '../../../services/link.service';
import rateService from '../../../services/rate.service';
import benefitService from '../../../services/benefit.service';
import User from "../../../models/user";
import Job from '../../../models/Job';
import Link from '../../../models/Link';
import SocialNetwork from '../../../models/socialNetwork';
import Benefit from '../../../models/Benefit';
import Utils from '../../../services/utils';
import { toast } from 'sonner';
import ProfileHeader from './components/ProfileHeader';
import ProfileInfo from './components/ProfileInfo';
import ProfileProfessional from './components/ProfileProfessional';
import ProfileProjects from './components/ProfileProjects';
import ProfileRates from './components/ProfileRates';
import ProfileLinks from './components/ProfileLinks';
import ProfileAvailability from './components/ProfileAvailability';

const Profil: React.FunctionComponent = () => {
    const params = useParams<{id:string}>();
    const router = useRouter();

    const [user, setUser] = useState(new User());
    const [userToPost, setUserToPost] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [jobs, setJobs] = useState([] as Job[]);
    const [socialNetworks, setSocialNetworks] = useState([] as SocialNetwork[]);
    const [benefits, setBenefits] = useState([] as Benefit[]);
    const [showAddRate, setShowAddRate] = useState(false);
    const [newRate, setNewRate] = useState<{ benefit?: Benefit | string, hourRate: string, dayRate: string }>({ 
        benefit: undefined, 
        hourRate: '', 
        dayRate: '' 
    });
    const [loading, setLoading] = useState(true);
    const [errors] = useState<{ [key: string]: string }>({});

    const authId = authService.getId();
    
    // Calcul de paramId de manière claire
    let paramId: number = 1;
    if (params?.id) {
        paramId = Number.parseInt(params.id);
    } else if (typeof authId === 'number') {
        paramId = authId;
    }
    
    const currentUser = authService.getCurrentUser();
    const isOwnProfile = currentUser && currentUser.id === paramId;

    const changeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.currentTarget;
        setUser({ ...user, [name]: value });
        setUserToPost({ '@id': user['@id'], ...userToPost, [name]: value });
    };

    const changeHandlerSelect = (name: string, value: string) => {
        const selectedJob = jobs.find((job) => job.id == value);
        
        if (selectedJob) {
            setUser({ ...user, [name]: selectedJob });
            setUserToPost({ '@id': user['@id'], ...userToPost, [name]: Utils.getColApiRessourceName(name, value) });
        }
    };

    const changeInputLink = (id: string, value: string) => {
        const updatedLinks = user.links.map(link => 
            link.id === id ? { ...link, url: value } : link
        );
        setUser({ ...user, links: updatedLinks });
    };

    const handleSubmitLink = async (link: Link) => {
        try {
            if (link.id === undefined) {
                await linkService.post({
                    url: link.url,
                    user: Utils.getColApiRessourceName('user', user.id + ""),
                    socialNetwork: Utils.getColApiRessourceName('social_network', link.socialNetwork.id)
                });
            } else {
                await linkService.put({
                    '@id': Utils.getColApiRessourceName('link', link.id),
                    id: link.id,
                    url: link.url
                });
            }
            toast.success('Lien mis à jour avec succès !');
        } catch (error) {
            console.error("Erreur lors de la sauvegarde du lien:", error);
            toast.error('Erreur lors de la sauvegarde du lien');
        }
    };

    const updateUser = async () => {
        try {
            await UserService.putUser(user.id, userToPost as User);
            setIsEditing(false);
            toast.success('Profil mis à jour avec succès !');
        } catch (error) {
            console.error("Erreur lors de la mise à jour du profil:", error);
            toast.error('Erreur lors de la mise à jour du profil');
        }
    };

    const handleRateChange = (rateId: string, field: 'hourRate' | 'dayRate', value: string) => {
        if (!user.rates) return;
        
        const updatedRates = user.rates.map(rate => {
            if (rate.id === rateId) {
                return { ...rate, [field]: value };
            }
            return rate;
        });
        
        setUser({ ...user, rates: updatedRates });
    };

    const handleSaveRate = async (rateId: string) => {
        if (!user.rates) return;
        
        const rate = user.rates.find(r => r.id === rateId);
        if (!rate) return;

        try {
            const updatedRate = await rateService.putRate(rate.id, {
                hourRate: typeof rate.hourRate === 'string' ? Number.parseFloat(rate.hourRate) : rate.hourRate,
                dayRate: typeof rate.dayRate === 'string' ? Number.parseFloat(rate.dayRate) : rate.dayRate
            });
            
            // Mettre à jour l'état avec les données retournées par l'API
            if (user.rates) {
                const updatedRates = user.rates.map(r => 
                    r.id === rateId ? updatedRate : r
                );
                setUser({ ...user, rates: updatedRates });
            }
            
            toast.success('Tarif mis à jour avec succès !');
        } catch (error) {
            console.error("Erreur lors de la mise à jour du tarif:", error);
            toast.error('Erreur lors de la mise à jour du tarif');
        }
    };

    const handleNewRateChange = (field: 'benefit' | 'hourRate' | 'dayRate', value: string) => {
        if (field === 'benefit') {
            setNewRate({ ...newRate, benefit: value });
        } else {
            setNewRate({ ...newRate, [field]: value });
        }
    };

    const handleAddRate = async () => {
        const benefitId = typeof newRate.benefit === 'string' ? newRate.benefit : newRate.benefit?.id;
        
        if (!benefitId || (!newRate.hourRate && !newRate.dayRate)) {
            toast.error('Veuillez sélectionner une prestation et renseigner au moins un tarif');
            return;
        }

        try {
            await rateService.postRate({
                hourRate: newRate.hourRate ? Number.parseFloat(newRate.hourRate) : undefined,
                dayRate: newRate.dayRate ? Number.parseFloat(newRate.dayRate) : undefined,
                benefit: Utils.getColApiRessourceName('benefit', benefitId) as any,
                provider: Utils.getColApiRessourceName('user', user.id + "") as any
            });

            // Recharger le profil complet pour avoir les rates à jour avec toutes les relations
            const updatedUser = await UserService.getUser(user.id);
            setUser(updatedUser);
            
            // Réinitialiser le formulaire et quitter le mode édition
            setNewRate({ benefit: undefined, hourRate: '', dayRate: '' });
            setShowAddRate(false);
            setIsEditing(false);
            
            toast.success('Tarif ajouté avec succès !');
        } catch (error) {
            console.error("Erreur lors de l'ajout du tarif:", error);
            toast.error("Erreur lors de l'ajout du tarif");
        }
    };

    const getAvailableBenefits = () => {
        if (!user.rates) return benefits;
        
        const usedBenefitIds = new Set(user.rates.map(rate => rate.benefit?.id));
        return benefits.filter(benefit => !usedBenefitIds.has(benefit.id));
    };

    useEffect(() => {
        async function init() {
            try {
                setLoading(true);
                const profil = await UserService.getUser(paramId);
                setUser(profil);

                const jobsList = await jobService.getJobs();
                setJobs(jobsList);

                const benefitsList = await benefitService.getBenefits();
                setBenefits(benefitsList);

                const networks = await socialNetworksService.getSocialNetworks();
                
                // Mapper les liens aux réseaux sociaux
                const linkNetworks = networks.map((network) => {
                    const matchingLinks = profil.links.filter((link) => 
                        link.socialNetwork.label === network.label
                    );
                    
                    if (matchingLinks.length > 0) {
                        network.links = matchingLinks;
                    }
                    
                    return network;
                });

                setSocialNetworks(linkNetworks);
            } catch (error) {
                console.error("Erreur lors du chargement du profil:", error);
            } finally {
                setLoading(false);
            }
        }
        init();
    }, [paramId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-dark to-dark-light flex items-center justify-center">
                <div className="text-white text-xl">Chargement du profil...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-dark to-dark-light py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header avec navigation */}
                <div className="mb-8">
                    <button
                        onClick={() => router.back()}
                        className="inline-flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Retour
                    </button>
                </div>

                {/* Composants du profil */}
                <div className="space-y-8">
                    <ProfileHeader 
                        user={user}
                        isOwnProfile={!!isOwnProfile}
                        isEditing={isEditing}
                        onEdit={() => setIsEditing(true)}
                        onSave={updateUser}
                        onCancel={() => setIsEditing(false)}
                    />

                    <ProfileInfo 
                        user={user}
                        jobs={jobs}
                        isEditing={isEditing}
                        errors={errors}
                        onChange={changeHandler}
                        onChangeSelect={changeHandlerSelect}
                    />

                    <ProfileProfessional 
                        isProfessional={user.isProfessional || false}
                        siret={user.siret}
                        isEditing={isEditing}
                        onChange={changeHandler}
                    />

                    {/* <ProfileProjects 
                        projects={user.projects}
                    /> */}

                    <ProfileRates 
                        rates={user.rates || []}
                        benefits={benefits}
                        isEditing={isEditing}
                        isOwnProfile={!!isOwnProfile}
                        showAddRate={showAddRate}
                        newRate={{ 
                            benefit: typeof newRate.benefit === 'string' 
                                ? benefits.find(b => String(b.id) === String(newRate.benefit)) 
                                : newRate.benefit,
                            hourRate: newRate.hourRate,
                            dayRate: newRate.dayRate
                        }}
                        onRateChange={handleRateChange}
                        onSaveRate={handleSaveRate}
                        onToggleAddRate={() => setShowAddRate(!showAddRate)}
                        onNewRateChange={handleNewRateChange}
                        onAddRate={handleAddRate}
                        getAvailableBenefits={getAvailableBenefits}
                    />

                    <ProfileAvailability 
                        userId={user.id}
                        isEditing={isEditing}
                        isOwnProfile={!!isOwnProfile}
                        onEditComplete={() => setIsEditing(false)}
                    />

                    <ProfileLinks 
                        links={user.links}
                        socialNetworks={socialNetworks}
                        isEditing={isEditing}
                        onChangeLink={changeInputLink}
                        onSubmitLink={handleSubmitLink}
                    />
                </div>
            </div>
        </div>
    );
};

export default Profil;
