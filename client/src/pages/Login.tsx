

import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../store/hooks";

import { login } from "../store/authSlice";


function Login() {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [rememberMe, setRememberMe] = useState(false);

  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { loading, error } = useAppSelector((state) => state.auth);

  async function handleSubmit(e: React.FormEvent) {

    e.preventDefault();

    const result = await dispatch(login({ email, password, rememberMe }));

    if (login.fulfilled.match(result)) {

      navigate("/dashboard");
    }
  }

  return (

<div className="auth-page">

      <form className="auth-form" onSubmit={handleSubmit}>

        <h2>Login</h2>

        {error && <p className="error-text">{error}</p>}



        <label>Email</label>

        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />


        <label>Password</label>

        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />


        <label className="checkbox-label">

          <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />

          Remember Me

        </label>

        <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>



        <p>Don't have an account? <Link to="/register">Register</Link></p>

      </form>

    </div>
  );
}

export default Login;
