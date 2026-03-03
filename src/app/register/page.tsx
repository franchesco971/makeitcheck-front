'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Job from '../../models/Job';
import User from '../../models/user';
import authService from '../../services/auth.service';
import JobService from "../../services/job.service";

interface ValidationErrors {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    passwordConfirmation?: string;
    job?: string;
    siret?: string;
}

const Register: React.FunctionComponent = () => {
    const router = useRouter();
    const [user, setUser] = useState<User>(() => {
        const newUser = new User();
        newUser.isProfessional = false; // Par défaut, l'utilisateur est un particulier
        return newUser;
    });
    const [errors, setErrors] = useState<ValidationErrors>({});
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [jobs, setJobs] = useState<Job[]>([]);
    const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async () => {
        try {
            const response = await JobService.getJobs();
            
            // Le service retourne directement le tableau de jobs
            const jobsList = Array.isArray(response) ? response : response?.["member"] || [];
            
            if (jobsList && jobsList.length > 0) {
                setJobs(jobsList);
                setUser(prev => ({ ...prev, job: `/api/jobs/${jobsList[0].id}` as any }));
            }
        } catch (error) {
            console.error("Erreur lors du chargement des métiers:", error);
        }
    };

    const validateFirstName = (value: string): string => {
        if (!value || value.trim().length === 0) {
            return 'Le prénom est requis';
        }
        if (value.length < 2) {
            return 'Le prénom doit contenir au moins 2 caractères';
        }
        if (!/^[a-zA-ZÀ-ÿ\s-]+$/.test(value)) {
            return 'Le prénom ne doit contenir que des lettres';
        }
        return '';
    };

    const validateLastName = (value: string): string => {
        if (!value || value.trim().length === 0) {
            return 'Le nom est requis';
        }
        if (value.length < 2) {
            return 'Le nom doit contenir au moins 2 caractères';
        }
        if (!/^[a-zA-ZÀ-ÿ\s-]+$/.test(value)) {
            return 'Le nom ne doit contenir que des lettres';
        }
        return '';
    };

    const validateEmail = (value: string): string => {
        if (!value || value.trim().length === 0) {
            return "L'email est requis";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            return 'Veuillez entrer une adresse email valide';
        }
        return '';
    };

    const validatePassword = (value: string): string => {
        if (!value || value.length === 0) {
            return 'Le mot de passe est requis';
        }
        if (value.length < 8) {
            return 'Le mot de passe doit contenir au moins 8 caractères';
        }
        if (!/(?=.*[a-z])/.test(value)) {
            return 'Le mot de passe doit contenir au moins une minuscule';
        }
        if (!/(?=.*[A-Z])/.test(value)) {
            return 'Le mot de passe doit contenir au moins une majuscule';
        }
        if (!/(?=.*\d)/.test(value)) {
            return 'Le mot de passe doit contenir au moins un chiffre';
        }
        return '';
    };

    const validatePasswordConfirmation = (value: string): string => {
        if (!value || value.length === 0) {
            return 'La confirmation du mot de passe est requise';
        }
        if (value !== user.password) {
            return 'Les mots de passe ne correspondent pas';
        }
        return '';
    };

    const validateSiret = (value: string): string => {
        // Le SIRET n'est pas obligatoire
        if (!value || value.trim().length === 0) {
            return '';
        }
        
        // Enlever les espaces
        const cleanedValue = value.replaceAll(/\s/g, '');
        
        // Le SIRET doit contenir exactement 14 chiffres
        if (!/^\d{14}$/.test(cleanedValue)) {
            return 'Le SIRET doit contenir exactement 14 chiffres';
        }
        
        return '';
    };

    const validateField = (name: string, value: string): string => {
        switch (name) {
            case 'firstName':
                return validateFirstName(value);
            case 'lastName':
                return validateLastName(value);
            case 'email':
                return validateEmail(value);
            case 'password':
                return validatePassword(value);
            case 'passwordConfirmation':
                return validatePasswordConfirmation(value);
            case 'siret':
                return validateSiret(value);
            default:
                return '';
        }
    };

    const validateForm = (): boolean => {
        const newErrors: ValidationErrors = {};
        
        newErrors.firstName = validateField('firstName', user.firstName || '');
        newErrors.lastName = validateField('lastName', user.lastName || '');
        newErrors.email = validateField('email', user.email || '');
        newErrors.password = validateField('password', user.password || '');
        newErrors.passwordConfirmation = validateField('passwordConfirmation', user.passwordConfirmation || '');

        // Valider le SIRET uniquement si l'utilisateur est un professionnel et qu'il a rempli le champ
        if (user.isProfessional && user.siret) {
            newErrors.siret = validateField('siret', user.siret);
        }

        const filteredErrors = Object.fromEntries(
            Object.entries(newErrors).filter(([_, value]) => value !== '')
        );

        setErrors(filteredErrors);
        return Object.keys(filteredErrors).length === 0;
    };

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setErrors({});

        try {
            await authService.register(user);
            setSuccessMessage('Inscription réussie ! Redirection vers la page de connexion...');
            setTimeout(() => {
                router.push('/login');
            }, 2000);
        } catch (error: any) {
            const apiErrors: ValidationErrors = {};
            
            if (error?.response?.data?.violations) {
                error.response.data.violations.forEach((violation: any) => {
                    apiErrors[violation.propertyPath as keyof ValidationErrors] = violation.message;
                });
            } else if (error?.response?.data?.message) {
                apiErrors.email = error.response.data.message;
            } else {
                apiErrors.email = "Une erreur s'est produite lors de l'inscription";
            }
            
            setErrors(apiErrors);
        } finally {
            setLoading(false);
        }
    };

    const handleBlur = (fieldName: string) => {
        setTouched({ ...touched, [fieldName]: true });
        const fieldValue = user[fieldName as keyof User] as string || '';
        const error = validateField(fieldName, fieldValue);
        
        if (error) {
            setErrors({ ...errors, [fieldName]: error });
        } else {
            const newErrors = { ...errors };
            delete newErrors[fieldName as keyof ValidationErrors];
            setErrors(newErrors);
        }
    };

    const changeHandler = ({ currentTarget }: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = currentTarget;
        
        // Gérer le changement de type d'utilisateur (professionnel/particulier)
        if (name === 'isProfessional') {
            const isPro = value === 'true';
            setUser({ 
                ...user, 
                isProfessional: isPro,
                siret: isPro ? user.siret : undefined // Réinitialiser le SIRET si passage en particulier
            });
            
            // Réinitialiser l'erreur SIRET si on passe en particulier
            if (!isPro && errors.siret) {
                const newErrors = { ...errors };
                delete newErrors.siret;
                setErrors(newErrors);
            }
            return;
        }
        
        setUser({ ...user, [name]: value });
        
        if (touched[name]) {
            const error = validateField(name, value);
            if (error) {
                setErrors({ ...errors, [name]: error });
            } else {
                const newErrors = { ...errors };
                delete newErrors[name as keyof ValidationErrors];
                setErrors(newErrors);
            }
        }
    };


    return (
        <div className="min-h-screen bg-gradient-to-b from-dark to-dark-light py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                {/* En-tête avec logo et navigation */}
                <div className="text-center mb-8">
                    <a href="/" className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors mb-6">
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        <span className="text-lg font-semibold">Retour à l'accueil</span>
                    </a>
                </div>

                <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary/20 p-8 md:p-12">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
                            Rejoignez la communauté
                        </h1>
                        <p className="text-gray-300 text-lg">
                            Créez votre compte MakeItCheck et démarrez votre aventure
                        </p>
                    </div>

                    {successMessage && (
                        <div className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30 backdrop-blur-sm">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <p className="text-green-400 text-sm font-medium">{successMessage}</p>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-6">
                        {/* Prénom et Nom */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-semibold text-gray-200 mb-2">
                                    Prénom <span className="text-primary">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="firstName"
                                    id="firstName"
                                    className={`w-full px-4 py-3 bg-dark/50 border rounded-lg text-white placeholder-gray-400 
                                    focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all
                                    ${errors.firstName ? 'border-red-500' : 'border-gray-600'}`}
                                    placeholder="Jean"
                                    value={user.firstName || ''}
                                    onChange={changeHandler}
                                    onBlur={() => handleBlur('firstName')}
                                />
                                {errors.firstName && (
                                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                        {errors.firstName}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="lastName" className="block text-sm font-semibold text-gray-200 mb-2">
                                    Nom <span className="text-primary">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="lastName"
                                    id="lastName"
                                    className={`w-full px-4 py-3 bg-dark/50 border rounded-lg text-white placeholder-gray-400 
                                    focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all
                                    ${errors.lastName ? 'border-red-500' : 'border-gray-600'}`}
                                    placeholder="Dupont"
                                    value={user.lastName || ''}
                                    onChange={changeHandler}
                                    onBlur={() => handleBlur('lastName')}
                                />
                                {errors.lastName && (
                                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                        {errors.lastName}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-200 mb-2">
                                Adresse email <span className="text-primary">*</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                className={`w-full px-4 py-3 bg-dark/50 border rounded-lg text-white placeholder-gray-400 
                                focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all
                                ${errors.email ? 'border-red-500' : 'border-gray-600'}`}
                                placeholder="jean.dupont@example.com"
                                value={user.email || ''}
                                onChange={changeHandler}
                                onBlur={() => handleBlur('email')}
                            />
                            {errors.email && (
                                <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                    </svg>
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Type de compte : Professionnel ou Particulier */}
                        <div>
                            <label htmlFor="isProfessional" className="block text-sm font-semibold text-gray-200 mb-2">
                                Type de compte <span className="text-primary">*</span>
                            </label>
                            <select
                                name="isProfessional"
                                id="isProfessional"
                                className="w-full px-4 py-3 bg-dark/50 border border-gray-600 rounded-lg text-white 
                                focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer"
                                value={user.isProfessional ? 'true' : 'false'}
                                onChange={changeHandler}
                            >
                                <option value="false" className="bg-dark-light">Particulier</option>
                                <option value="true" className="bg-dark-light">Professionnel</option>
                            </select>
                            <p className="mt-2 text-xs text-gray-400">
                                {user.isProfessional 
                                    ? 'Vous êtes une entreprise ou un travailleur indépendant' 
                                    : 'Vous êtes un particulier'}
                            </p>
                        </div>

                        {/* SIRET (affiché uniquement pour les professionnels) */}
                        {user.isProfessional && (
                            <div className="bg-dark/30 border border-primary/20 rounded-lg p-5 backdrop-blur-sm">
                                <label htmlFor="siret" className="block text-sm font-semibold text-gray-200 mb-2">
                                    Numéro SIRET
                                    {' '}
                                    <span className="ml-2 text-xs font-normal text-gray-400">(optionnel)</span>
                                </label>
                                <input
                                    type="text"
                                    name="siret"
                                    id="siret"
                                    className={`w-full px-4 py-3 bg-dark/50 border rounded-lg text-white placeholder-gray-400 
                                    focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all
                                    ${errors.siret ? 'border-red-500' : 'border-gray-600'}`}
                                    placeholder="123 456 789 01234"
                                    value={user.siret || ''}
                                    onChange={changeHandler}
                                    onBlur={() => handleBlur('siret')}
                                    maxLength={17}
                                />
                                {errors.siret ? (
                                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                        {errors.siret}
                                    </p>
                                ) : (
                                    <p className="mt-2 text-xs text-gray-400 flex items-center gap-1">
                                        <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Le SIRET doit contenir 14 chiffres
                                    </p>
                                )}
                            </div>
                        )}

                        {/* Métier */}
                        <div>
                            <label htmlFor="job" className="block text-sm font-semibold text-gray-200 mb-2">
                                Votre métier <span className="text-primary">*</span>
                            </label>
                            <select
                                name="job"
                                id="job"
                                className="w-full px-4 py-3 bg-dark/50 border border-gray-600 rounded-lg text-white 
                                focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer"
                                value={typeof user.job === 'string' ? user.job : `/api/jobs/${user.job?.id || ''}`}
                                onChange={changeHandler}
                            >
                                {jobs.map(job => (
                                    <option key={job.id} value={`/api/jobs/${job.id}`} className="bg-dark-light">
                                        {job.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Mots de passe */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-200 mb-2">
                                    Mot de passe <span className="text-primary">*</span>
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    id="password"
                                    className={`w-full px-4 py-3 bg-dark/50 border rounded-lg text-white placeholder-gray-400 
                                    focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all
                                    ${errors.password ? 'border-red-500' : 'border-gray-600'}`}
                                    placeholder="••••••••"
                                    value={user.password || ''}
                                    onChange={changeHandler}
                                    onBlur={() => handleBlur('password')}
                                />
                                {errors.password && (
                                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="passwordConfirmation" className="block text-sm font-semibold text-gray-200 mb-2">
                                    Confirmation <span className="text-primary">*</span>
                                </label>
                                <input
                                    type="password"
                                    name="passwordConfirmation"
                                    id="passwordConfirmation"
                                    className={`w-full px-4 py-3 bg-dark/50 border rounded-lg text-white placeholder-gray-400 
                                    focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all
                                    ${errors.passwordConfirmation ? 'border-red-500' : 'border-gray-600'}`}
                                    placeholder="••••••••"
                                    value={user.passwordConfirmation || ''}
                                    onChange={changeHandler}
                                    onBlur={() => handleBlur('passwordConfirmation')}
                                />
                                {errors.passwordConfirmation && (
                                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                        </svg>
                                        {errors.passwordConfirmation}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Critères du mot de passe */}
                        <div className="bg-dark/30 border border-gray-700/50 rounded-lg p-5 backdrop-blur-sm">
                            <p className="text-sm font-semibold text-gray-200 mb-3 flex items-center gap-2">
                                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                Le mot de passe doit contenir :
                            </p>
                            <ul className="space-y-2">
                                <li className={`text-sm flex items-center gap-2 transition-colors ${
                                    user.password?.length >= 8 ? 'text-primary font-medium' : 'text-gray-400'
                                }`}>
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    Au moins 8 caractères
                                </li>
                                <li className={`text-sm flex items-center gap-2 transition-colors ${
                                    /(?=.*[a-z])/.test(user.password || '') ? 'text-primary font-medium' : 'text-gray-400'
                                }`}>
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    Une lettre minuscule
                                </li>
                                <li className={`text-sm flex items-center gap-2 transition-colors ${
                                    /(?=.*[A-Z])/.test(user.password || '') ? 'text-primary font-medium' : 'text-gray-400'
                                }`}>
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    Une lettre majuscule
                                </li>
                                <li className={`text-sm flex items-center gap-2 transition-colors ${
                                    /(?=.*\d)/.test(user.password || '') ? 'text-primary font-medium' : 'text-gray-400'
                                }`}>
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    Un chiffre
                                </li>
                            </ul>
                        </div>

                        {/* Bouton de soumission */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 px-6 bg-gradient-to-r from-primary to-primary-dark rounded-lg 
                            text-dark font-bold text-lg shadow-lg shadow-primary/30 
                            hover:shadow-xl hover:shadow-primary/50 hover:-translate-y-0.5 
                            focus:outline-none focus:ring-2 focus:ring-primary/50 
                            transition-all duration-300 
                            ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02]'}`}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Inscription en cours...
                                </span>
                            ) : (
                                "Créer mon compte"
                            )}
                        </button>

                        {/* Lien vers la connexion */}
                        <div className="text-center pt-4 border-t border-gray-700/50">
                            <p className="text-gray-300">
                                Vous avez déjà un compte ?{' '}
                                <a href="/login" className="font-semibold text-primary hover:text-primary-light transition-colors">
                                    Se connecter
                                </a>
                            </p>
                        </div>
                    </form>
                </div>

                {/* Footer info */}
                <div className="text-center mt-8 text-gray-400 text-sm">
                    <p>
                        En vous inscrivant, vous acceptez nos{' '}
                        <a href="/terms" className="text-primary hover:underline">conditions d'utilisation</a>
                        {' '}et notre{' '}
                        <a href="/privacy" className="text-primary hover:underline">politique de confidentialité</a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register;