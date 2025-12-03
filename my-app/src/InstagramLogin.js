import React, { useState } from "react";
import "./InstagramLogin.css";

function InstagramLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Username:", username);
    console.log("Password:", password);
    alert("Login clicked!");
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h1 className="logo">Instagram</h1>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Phone number, username, or email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Log In
          </button>
        </form>

        <div className="divider">OR</div>

        {/* FIXED — anchor replaced with button */}
        <button type="button" className="fb-login">
          Log in with Facebook
        </button>

        {/* FIXED — anchor replaced with button */}
        <button type="button" className="forgot">
          Forgot password?
        </button>
      </div>

      <div className="signup-box">
        Don't have an account?{" "}
        {/* FIXED — anchor replaced with button */}
        <button type="button" className="signup-btn">
          Sign up
        </button>
      </div>
    </div>
  );
}

export default InstagramLogin;
