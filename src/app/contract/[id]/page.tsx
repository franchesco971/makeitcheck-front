'use client'

import React, { Component, useState } from "react";
import Project from '../../../models/Project';
import ProjectService from '../../../services/Project.service';
import { Link, useParams } from 'react-router-dom'
import authService from '../../../services/auth.service';
import Contract from "../../../models/Contract.";
import ContractService from "@/services/Contract.service";
// import ContractService from "../../../services/Contract.service";

// interface ChildProps extends RouteComponentProps<any>{
//     mine: boolean
// }

const List: React.FC = () => {
    const [contracts, setContracts] = useState<Contract[]>([])
    const currentUser = authService.getCurrentUser()
    // const { id } = useParams()
    const { id } = useParams<{id:string}>();

    React.useEffect(() => {
        // console.log(mine)
        async function init() {
            if (!id) return;
            let contracts = []
            // if (mine) {
            //     contracts = await ContractService.getContracts(currentUser?.id.toString(), "", "applicant.id")
            // } else {
                contracts = await ContractService.getContracts(id, '', "project.id")
            // }
            // const tabProjects = projects.map((project) => {
            //     return {label: event.label, value: event.id, groupBy: "event"}
            // })
            setContracts(contracts)
        }
        init()
    // }, [mine])
    }, [id])

    return (
        <div>
            <div>List</div>
            <div>
            {
                contracts.map((contract) => (
                    <div key={contract.id}>
                        {contract.id} : {contract.benefit?.label} <Link to={'/requests/' + id}>Requests </Link>
                    </div>
                ))
            }
            </div>
        </div>
    )
}

export default List