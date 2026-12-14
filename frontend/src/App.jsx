import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Analyze from "./pages/Analyze";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import {
  FaChartPie,
  FaRobot,
  FaHistory,
  FaSignOutAlt
} from "react-icons/fa";

import "./App.css";

function App() {

  const [page, setPage] =
    useState("dashboard");

  const [isLoggedIn, setIsLoggedIn] =
    useState(
      !!localStorage.getItem("token")
    );
    const [showSignup, setShowSignup] =
  useState(false);

  if (!isLoggedIn) {
  return (

    <div className="auth-page">

      <div className="auth-overlay">

        <div className="auth-box">

          <h1>
            🧠 MindPulse AI
          </h1>

          <p>
            AI Mental Health &
            Career Guidance Platform
          </p>

          {showSignup ? (

            <Signup />

          ) : (

            <Login
              setIsLoggedIn={
                setIsLoggedIn
              }
            />

          )}

          <button
            className="switch-btn"
            onClick={() =>
              setShowSignup(
                !showSignup
              )
            }
          >
            {showSignup
              ? "Already have an account? Login"
              : "Don't have an account? Signup"}
          </button>

        </div>

      </div>

    </div>

  );
}

  return (
    <div className="container">

      <div className="background-animation">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="hero">

        <h1>
          🧠 MindPulse AI
        </h1>

        <h2>
          Welcome Back,
          {" "}
          {localStorage.getItem("username")}
        </h2>

        <p>
          AI Powered Mental Health,
          Career Guidance &
          Emotional Analytics
        </p>

        <div className="hero-badges">

          <span>🤖 Gemini AI</span>
          <span>🧠 DistilRoBERTa</span>
          <span>⚡ FastAPI</span>
          <span>📊 Analytics</span>

        </div>

      </div>

      <div className="navbar">

        <button
          onClick={() =>
            setPage("dashboard")
          }
        >
          <FaChartPie />
          {" "}
          Dashboard
        </button>

        <button
          onClick={() =>
            setPage("analyze")
          }
        >
          <FaRobot />
          {" "}
          Analyze
        </button>

        <button
          onClick={() =>
            setPage("history")
          }
        >
          <FaHistory />
          {" "}
          History
        </button>

        <div className="user-info">
          👋 Welcome,
          {" "}
          {localStorage.getItem("username")}
        </div>

        <button
          onClick={() => {

            localStorage.removeItem(
              "token"
            );

            localStorage.removeItem(
              "username"
            );

            setIsLoggedIn(false);

          }}
        >
          <FaSignOutAlt />
          {" "}
          Logout
        </button>

      </div>

      {page === "dashboard" &&
        <Dashboard />
      }

      {page === "analyze" &&
        <Analyze />
      }

      {page === "history" &&
        <History />
      }

      <footer>

        <p>
          🧠 MindPulse AI © 2026
        </p>

        <p>
          Powered by FastAPI,
          MongoDB,
          ChromaDB,
          Gemini AI &
          HuggingFace
        </p>

      </footer>

    </div>
  );
}

export default App;