import React, { Component, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Project from '../../models/Project';
import ProjectService from '../../services/Project.service';


const ProjectPage: React.FunctionComponent = () => {
    const { id } = useParams();
    // console.log(id)

    const [project, setProject] = useState(new Project)

    useEffect(() => {
        async function init() {
            try {
                const projectItem = await ProjectService.getProject(String(id))
                console.log(projectItem)
                setProject(projectItem)
            } catch (error) {
                console.warn(error)
            }
        }

        init()
    }, [id]);

    return (
        <div>
            {project.event && <h1>Project {project.id} : {project.event.label}</h1>}
            <div>Deadline : {project.deadlineDate}</div>
            <div>Il commence à : {project.startDate}</div>
            <div>il se termine à : {project.endDate}</div>
            <div>Description : {project.description}</div>
            <div>transport gratuit : {project.transportFree ? "YES" : "NO"}</div>
            <div>
                Lieu :
                <div>{project.location?.address}</div>
                <div>{project.location?.zipcode} {project.location?.city}</div>


                <div>Région: {project.location?.frenchDepartment?.region.label}</div>
                <div>Département: {project.location?.frenchDepartment?.label}</div>
                <div>{project.location?.country}</div>
            </div>
            <div>
                <h3>Prestations</h3>
                <div>
                    {
                        project.contracts.map((contract) => (
                            <div key={contract.id}>
                                <p >{contract.benefit?.label}</p>
                                <p>statut: {contract.status}</p>                                
                            </div>                            
                        ))
                    }   
                </div>
            </div>
        </div>
    )
}

export default ProjectPage