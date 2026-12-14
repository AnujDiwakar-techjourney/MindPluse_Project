import { useEffect, useState } from "react";
import CategoryChart from "../CategoryChart";
import EmotionChart from "../EmotionChart";
function Dashboard() {

  const [stats, setStats] = useState(null);

  useEffect(() => {

    fetch("http://127.0.0.1:8000/dashboard")
      .then((response) => response.json())
      .then((data) => setStats(data))
      .catch((error) =>
        console.error(error)
      );

  }, []);

  if (!stats) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>

      <div className="main-stat-card">
        <h3>Total Analyses</h3>
        <h1>{stats.total_problems}</h1>
        <p>
          Problems Processed by MindPulse AI
        </p>
      </div>

      <div className="stats-grid">

        <div className="card">
          <h3>💼 Career</h3>
          <p>{stats.career}</p>
        </div>

        <div className="card">
          <h3>📚 Education</h3>
          <p>{stats.education}</p>
        </div>

        <div className="card">
          <h3>🧠 Mental Health</h3>
          <p>{stats.mental_health}</p>
        </div>

        <div className="card">
          <h3>❤️ Relationship</h3>
          <p>{stats.relationship}</p>
        </div>

        <div className="card">
          <h3>😨 Fear</h3>
          <p>{stats.fear}</p>
        </div>

        <div className="card">
          <h3>😢 Sadness</h3>
          <p>{stats.sadness}</p>
        </div>

        <div className="card">
          <h3>😡 Anger</h3>
          <p>{stats.anger}</p>
        </div>

        <div className="card">
          <h3>😊 Joy</h3>
          <p>{stats.joy}</p>
        </div>

      </div>

      <div className="chart-grid">

        <div className="card">
          <h2>📊 Category Distribution</h2>

          <CategoryChart
            stats={stats}
          />
        </div>

        <div className="card">
          <h2>😊 Emotion Distribution</h2>

          <EmotionChart
            stats={stats}
          />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;