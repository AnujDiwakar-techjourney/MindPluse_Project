import { useState } from "react";

function Signup() {

  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const handleSignup = async () => {

    setError("");

    if (!username.trim()) {
      setError(
        "Please enter username"
      );
      return;
    }

    if (username.length < 3) {
      setError(
        "Username must be at least 3 characters"
      );
      return;
    }

    if (!email.trim()) {
      setError(
        "Please enter email"
      );
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError(
        "Please enter valid email"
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
          "http://127.0.0.1:8000/register",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
              username,
              email,
              password
            })
          }
        );

      const data =
        await response.json();

      if (
        data.message ===
        "Registration successful"
      ) {

        alert(
          "Account Created Successfully ✅"
        );

      } else {

        setError(
          data.message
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
        🚀
      </div>

      <h2>
        Create Account
      </h2>

      <p>
        Join the MindPulse AI
        Platform
      </p>

      {error && (

        <div className="error-box">
          {error}
        </div>

      )}

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(
            e.target.value
          )
        }
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) =>
          setEmail(
            e.target.value
          )
        }
      />

      <input
        type="password"
        placeholder="Create Password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />

      <button
        onClick={
          handleSignup
        }
      >
        Create Account
      </button>

    </div>

  );
}

export default Signup;