import React, { useState, useEffect } from "react";
import { registerUser } from "./api";

const RegisterForm = ({ switchToLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");

  const [messageOpen, setMessageOpen] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [messageType, setMessageType] = useState("info"); // info, success, error

  // Check password strength
  const checkStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/\d/.test(pwd)) score++;
    if (/[@$!%*?&]/.test(pwd)) score++;

    if (score <= 2) return "Weak";
    if (score === 3 || score === 4) return "Medium";
    if (score === 5) return "Strong";
  };

  useEffect(() => {
    setPasswordStrength(checkStrength(password));
  }, [password]);

  const showModalMessage = (text, type = "info") => {
    setMessageText(text);
    setMessageType(type);
    setMessageOpen(true);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (passwordStrength === "Weak") {
      showModalMessage("Password is too weak! Make it stronger.", "error");
      return;
    }

    setLoading(true);
    try {
      const data = await registerUser({ username, password });
      showModalMessage(data.message || "Registration successful!", "success");
      setTimeout(() => switchToLogin(), 1500); // auto-switch after showing success
    } catch (err) {
      showModalMessage(err.message || "Registration failed", "error");
    } finally {
      setLoading(false);
    }
  };

  // Inline MessageModal component
  const MessageModal = ({ message, type, onClose }) => {
    const bgColor =
      type === "success" ? "#00ff7f" : type === "error" ? "#ff4c4c" : "#00f0ff";
    return (
      <div className="overlay">
        <div className="modal" style={{ borderColor: bgColor }}>
          <p style={{ color: bgColor, fontWeight: "bold" }}>{message}</p>
          <button
            onClick={onClose}
            style={{
              marginTop: "15px",
              padding: "8px 12px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: bgColor,
              color: "#0a0a0a",
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="form-container">
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Create Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {password && (
          <div className={`password-strength ${passwordStrength.toLowerCase()}`}>
            Password strength: {passwordStrength}
          </div>
        )}
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
      <p>
        Already registered?{" "}
        <button onClick={switchToLogin} className="link-btn">
          Login
        </button>
      </p>

      {/* Message Modal */}
      {messageOpen && (
        <MessageModal
          message={messageText}
          type={messageType}
          onClose={() => setMessageOpen(false)}
        />
      )}

      {/* Inline CSS for modal overlay */}
      <style>{`
        .overlay {
          position: fixed;
          top:0;
          left:0;
          width:100%;
          height:100%;
          background: rgba(0,0,0,0.75);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999;
        }
        .modal {
          background-color: #111;
          padding: 20px;
          border-radius: 10px;
          border: 2px solid #00f0ff;
          z-index: 1000;
          width: 350px;
          text-align: center;
        }
      `}</style>
    </div>
  );
};

export default RegisterForm;
