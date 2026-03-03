import React, { Component, useState } from "react";
import { Link, useNavigate, useParams } from 'react-router-dom'
import RequestService from "../../services/Request.service";
import Request from "../../models/Request";
import { Button } from "rsuite";
import eventService from "../../services/event.service";
import Contract from "../../models/Contract.";
import ContractService from "../../services/Contract.service";
import moment from 'moment';

const List: React.FC = () => {
    const { idContract } = useParams();
    const [requests, setRequests] = useState<Request[]>([])
    const [contract, setContract] = useState<Contract>(new Contract)
    const [deadlineDate, setDeadlineDate] = useState(moment())

    React.useEffect(() => {
        async function init() {
            // let requests = []
            // requests = await RequestService.getRequests(idContract || '', '', "contract.id")
            // setRequests(requests)

            let contract = await ContractService.getContrat(idContract || '', true)
            setContract(contract)

            setDeadlineDate(moment(contract.project?.deadlineDate))
        }
        init()
    }, [])

    return (
        <div>
            <div>Request list</div>
            <div>
            {
                contract.requests?.map((request) => (
                    <div key={request.id}>
                        {request.id} : <Link to={'/profil/' + request.provider?.id }>{request.provider?.username} </Link> - 
                        {
                            request.requestStatus == 1 ?
                            <>
                                { deadlineDate.diff(moment()) < 0 && 
                                    <Button to={'/requests/' + idContract }>Accepter </Button>
                                }
                                <Button to={'/requests/' + idContract }>Decliner </Button>
                            </>
                            : request.requestStatus == 2 ?
                                <span> Accepté </span>
                                : <span> Refusé </span>
                        }
                    </div>
                ))
            }
            </div>
        </div>
    )
}

export default List