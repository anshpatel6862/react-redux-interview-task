// src/pages/Login.jsx
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("emilys"); // Default working user
  const [password, setPassword] = useState("emilyspass"); // Default working pass
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Redux state se data nikala
  const { user, token, loading, error } = useSelector((state) => state.auth);

  // AUTOMATIC REDIRECT: Jab bhi token aur user mil jaye, Products page par bhej do
  useEffect(() => {
    if (token && user) {
      navigate("/products");
    }
  }, [token, user, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginUser({ username, password }));
  };

  return (
    <div className="container mt-5 col-md-4">
      <div className="card p-4 shadow">
        <h2 className="text-center mb-4">Login</h2>
        
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input 
              type="text" 
              className="form-control" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-control" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <button className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;