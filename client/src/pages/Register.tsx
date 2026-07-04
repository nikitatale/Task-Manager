
import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../store/hooks";

import { register } from "../store/authSlice";

function Register() {

  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("employee");

  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { loading, error } = useAppSelector((state) => state.auth);

  async function handleSubmit(e: React.FormEvent) {

    e.preventDefault();

    const result = await dispatch(register({ fullName, email, password, confirmPassword, role }));

    if (register.fulfilled.match(result)) {

      navigate("/dashboard");
    }
  }

  return (

<div className="auth-page">


      <form className="auth-form" onSubmit={handleSubmit}>

        <h2>Register</h2>

        {error && <p className="error-text">{error}</p>}


        <label>Full Name</label>

        <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required />

        <label>Email</label>

        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Password</label>

        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <small>At least 8 characters, with uppercase, lowercase and a number</small>


        <label>Confirm Password</label>

        <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />

        <label>Role</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>

          <option value="employee">Employee</option>

          <option value="admin">Admin</option>
        </select>

        <button type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</button>



        <p>Already have an account? <Link to="/login">Login</Link></p>

      </form>
    </div>
  );
}

export default Register;
