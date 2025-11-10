import React, { useState } from "react";
import { loginUser } from "./api";

const LoginForm = ({ onLoginSuccess, switchToRegister, showMessage }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser({ username, password });
      showMessage("Login successful! Welcome back.", "success");
      onLoginSuccess(data.userId);
    } catch (err) {
      showMessage(err.message || "Login failed. Please try again.", "error");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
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
        <button type="submit">Login</button>
      </form>
      <p>
        Don’t have an account?{" "}
        <button onClick={switchToRegister} className="link-btn">
          Register
        </button>
      </p>
    </div>
  );
};

export default LoginForm;
