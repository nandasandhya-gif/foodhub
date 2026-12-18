
import { useState } from "react";

function Auth({ onLogin }) {
  const [mode, setMode] = useState("customer");
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isRegister
        ? "/api/auth/register"
        : mode === "admin"
        ? "/api/auth/admin-login"
        : "/api/auth/customer-login";

      const body = isRegister
        ? { name, email, password }
        : { email, password };

      const response = await fetch(
        `http://localhost:5000${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(body)
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Authentication failed");
      }

      if (isRegister) {
        alert("Registration successful! Please login.");
        setIsRegister(false);
        setMode("customer");
        setPassword("");
        return;
      }

      if (mode === "admin") {
        localStorage.setItem("adminToken", data.token);
      } else {
        localStorage.setItem("customerToken", data.token);
        localStorage.setItem("customerUser", JSON.stringify(data.user));
      }

      onLogin(mode, data.user);

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      maxWidth: "430px",
      margin: "60px auto",
      padding: "30px",
      background: "#fff",
      borderRadius: "15px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
    }}>

      <h1 style={{ textAlign: "center", color: "#3254a8" }}>
        🍽️ FoodHub
      </h1>

      <h2 style={{ textAlign: "center" }}>
        {isRegister
          ? "Create Account"
          : mode === "admin"
          ? "Admin Login"
          : "Customer Login"}
      </h2>

      {!isRegister && (
        <div style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px"
        }}>
          <button
            type="button"
            onClick={() => setMode("customer")}
            style={{
              flex: 1,
              padding: "12px",
              background: mode === "customer" ? "#3254a8" : "#eee",
              color: mode === "customer" ? "#fff" : "#333",
              border: "none",
              borderRadius: "8px"
            }}
          >
            Customer
          </button>

          <button
            type="button"
            onClick={() => setMode("admin")}
            style={{
              flex: 1,
              padding: "12px",
              background: mode === "admin" ? "#3254a8" : "#eee",
              color: mode === "admin" ? "#fff" : "#333",
              border: "none",
              borderRadius: "8px"
            }}
          >
            Admin
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit}>

        {isRegister && (
          <>
            <label>Full Name</label>
            <input
              style={inputStyle}
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </>
        )}

        <label>Email Address</label>
        <input
          style={inputStyle}
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          style={inputStyle}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "13px",
            marginTop: "15px",
            background: "#3254a8",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          {loading
            ? "Please wait..."
            : isRegister
            ? "Register"
            : "Login"}
        </button>

      </form>

      {mode === "customer" && (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          {isRegister ? "Already have an account?" : "New customer?"}

          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            style={{
              border: "none",
              background: "none",
              color: "#3254a8",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            {isRegister ? " Login" : " Register"}
          </button>
        </p>
      )}

    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "8px 0 18px",
  border: "1px solid #ccc",
  borderRadius: "7px",
  boxSizing: "border-box"
};

export default Auth;
