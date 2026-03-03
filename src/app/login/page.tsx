'use client'

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import AuthService from "../../services/auth.service";
import { toast } from 'sonner';
import './login.css';

const Login: React.FC = () => {
  const router = useRouter();

  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  })
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("")

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true)
    setErrorMessage("")

    try {
      await AuthService.login(credentials)
      toast.success("Vous êtes connecté")
      router.push('/dashboard')
    } catch (error: any) {
      const errorMsg = error?.message || "Erreur de connexion"
      setErrorMessage(errorMsg)
      toast.error(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  const changeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget
    setCredentials({ ...credentials, [name]: value })
  }

  return (
    <div className="col-md-12">
      <div className="card card-container">
        <img
          src="//ssl.gstatic.com/accounts/ui/avatar_2x.png"
          alt="profile-img"
          className="profile-img-card"
        />

        <form
          onSubmit={handleLogin}
          className="needs-validation"
          noValidate
        >
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={credentials.email}
              onChange={changeHandler}
              required
              autoComplete="email"
            />
            <div className="invalid-feedback">Email invalide</div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={credentials.password}
              onChange={changeHandler}
              required
              autoComplete="current-password"
            />
          </div>

          <div className="form-group">
            <button
              className="btn btn-primary btn-block"
              disabled={loading}
              type="submit"
            >
              {loading && (
                <span className="spinner-border spinner-border-sm"></span>
              )}
              <span>{loading ? " Connexion..." : "Se connecter"}</span>
            </button>
          </div>

          {errorMessage && (
            <div className="form-group">
              <div className="alert alert-danger" role="alert">
                {errorMessage}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;