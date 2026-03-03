import React, { useState } from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import "../styles/home.css"
import Project from './project/Index';
import Register from './Register';
import Authservice from '../services/auth.service'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Profil from './Profil';
import Login from './Login';
import SearchBar from './search/SearchBar';
import Create from './project/Create';
import List from './project/List';
import ContractList from './contract/List';
import RequestList from './request/List';
import ProtectedRoute from '../components/ProtectedRoute';

function Home() {

    const [isOnline, setIsOnline] = useState(Authservice.getIsOnline(Authservice.handleStatusChange));
    
    // let getUsers = async () => {
    //     try {
    //         let result = await http.get(`${API_URL}api/users`, {
    //             params: {}
    //         })

    //         console.log(result)
    //         return result.data  
    //     } catch (error) {
    //         console.log(error)
    //     }
    // }


        return (
            <>
               <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                   <Link className={"navbar-brand"} to={"/"}> Symfony React Project 2</Link>
                   <div className="collapse navbar-collapse" id="navbarText">
                       <ul className="navbar-nav mr-auto">
                           <li className="nav-item">
                               <Link className={"nav-link"} to={"/project/create"}> Create </Link>
                           </li>
    
                           <li className="nav-item">
                               <Link className={"nav-link"} to={"/profil"}> Profil</Link>
                           </li>
                           <li className="nav-item">
                               <Link className={"nav-link"} to={"/profil/2"}> User 2</Link>
                           </li>
                           <li className="nav-item">
                               <Link className={"nav-link"} to={"/projects"}> Projects</Link>
                           </li>
                           <li className="nav-item">
                               <Link className={"nav-link"} to={"/projects/me"}> My Projects</Link>
                           </li>
                           <li className="nav-item">
                            {
                                isOnline ?
                                <button className="btn btn-primary" onClick={() => {Authservice.logout(); setIsOnline(false)}}>Se deconnecter</button>
                                :
                                <>
                                    <Link className={"btn btn-primary"} to={"/login"}>Se connecter</Link>
                                    <Link className={"btn btn-primary ml-1"} to={"/register"}>S'inscrire</Link>
                                </>
                            }
                           </li>
                       </ul>
                        <SearchBar />
                   </div>
               </nav>
                {isOnline && <div>Is logged in 222</div>}
                <Routes>
                    <Route path="/" element={<Navigate to="/" replace />} />
                    <Route path="/projects/me" element={<ProtectedRoute><List mine={true} /></ProtectedRoute>} />
                    <Route path="/projects" element={<ProtectedRoute><List mine={false} /></ProtectedRoute>} />
                    <Route path="/project/create" element={<ProtectedRoute><Create /></ProtectedRoute>} />
                    <Route path="/project/update/:id" element={<ProtectedRoute><Create /></ProtectedRoute>} /> 
                    <Route path="/project/:id/benefits" element={<ContractList />} />
                    <Route path="/requests/:idContract" element={<RequestList />} />         
                    {/* <Route path="/project/:id/benefits" element={<ProtectedRoute><ContractList mine={false} /></ProtectedRoute>} /> */}
                    {/* <Route path="/project/:id/benefits/me" element={<ProtectedRoute><ContractList mine={true} /></ProtectedRoute>} /> */}
                    <Route path="/project/:id" element={<ProtectedRoute><Project /></ProtectedRoute>} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/profil/:id" element={<ProtectedRoute><Profil /></ProtectedRoute>} />
                    <Route path="/profil" element={<ProtectedRoute><Profil /></ProtectedRoute>} />
                    <Route path="/login" element={isOnline ? <Navigate to="/profil" replace /> : <Login onLogin={setIsOnline} />} />
                </Routes>

                <ToastContainer position="bottom-left"/>
            </>
           
        )
}
    
export default Home;