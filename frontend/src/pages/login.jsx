import { useState } from "react";

function Login({ setIsLoggedIn }) {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const handleLogin = async () => {

    setError("");

    if (!email.trim()) {
      setError(
        "Please enter your email"
      );
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError(
        "Please enter a valid email"
      );
      return;
    }

    if (!password.trim()) {
      setError(
        "Please enter password"
      );
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must be at least 6 characters"
      );
      return;
    }

    try {

      const response =
        await fetch(
          "http://127.0.0.1:8000/login",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
              email,
              password
            })
          }
        );

      const data =
        await response.json();

      if (data.access_token) {

        localStorage.setItem(
          "token",
          data.access_token
        );

        localStorage.setItem(
          "username",
          data.username
        );

        setIsLoggedIn(true);

      } else {

        setError(
          data.message ||
          "Login failed"
        );

      }

    } catch (error) {

      console.error(error);

      setError(
        "Unable to connect to server"
      );

    }

  };

  return (

    <div className="auth-card">

      <div className="auth-icon">
        🔐
      </div>

      <h2>
        Welcome Back
      </h2>

      <p>
        Sign in to continue your
        MindPulse journey
      </p>

      {error && (

        <div className="error-box">
          {error}
        </div>

      )}

      <input
        type="email"
        placeholder="Enter Email Address"
        value={email}
        onChange={(e) =>
          setEmail(
            e.target.value
          )
        }
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />

      <button
        onClick={handleLogin}
      >
        Login Now
      </button>

    </div>

  );
}

export default Login;