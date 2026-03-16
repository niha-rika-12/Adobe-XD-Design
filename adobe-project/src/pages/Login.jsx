import React from 'react';
import '../Login.css';

const Login = () => {
  return (
    <div className="login-container">
      <h1 className="login-title">Signin to your PopX account</h1>
      <p className="login-subtext">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>

      {/* Email Address Input */}
      <div className="input-group">
        <label className="input-label">Email Address</label>
        <input 
          type="email" 
          className="login-input" 
          placeholder="Enter email address" 
        />
      </div>

      {/* Password Input */}
      <div className="input-group">
        <label className="input-label">Password</label>
        <input 
          type="password" 
          className="login-input" 
          placeholder="Enter password" 
        />
      </div>

      <button className="btn-login">Login</button>
    </div>
  );
};

export default Login;