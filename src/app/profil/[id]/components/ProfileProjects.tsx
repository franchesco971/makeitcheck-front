import React from 'react';
import Link from 'next/link';
import Project from '../../../../models/Project';

interface ProfileProjectsProps {
    projects: Project[];
}

const ProfileProjects: React.FC<ProfileProjectsProps> = ({ projects }) => {
    if (!projects || projects.length === 0) {
        return null;
    }

    return (
        <div className="bg-dark-lighter/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-primary/20 p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-2 h-8 bg-gradient-to-b from-primary to-primary-dark rounded-full mr-3"></span>
                Projets
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <Link
                        key={project.id}
                        href={`/project/${project.id}`}
                        className="bg-dark/50 rounded-xl p-6 border border-gray-700 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
                    >
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                            {project.title}
                        </h3>
                        <p className="text-gray-400 mb-4 line-clamp-3">
                            {project.description}
                        </p>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">
                                {project.location?.city || 'Lieu non spécifié'}
                            </span>
                            <span className="text-primary font-semibold group-hover:translate-x-1 transition-transform">
                                Voir →
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ProfileProjects;
