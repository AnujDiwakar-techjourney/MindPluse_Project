import { useState } from "react";
import axios from "axios";

function App() {

  const [problem, setProblem] = useState("");
  const [response, setResponse] = useState("");

  const submitProblem = async () => {

    try {

      const result = await axios.post(
        "http://127.0.0.1:8000/analyze",
        {
          text: problem,
        }
      );

      setResponse(result.data.message);

    } catch (error) {

      console.log(error);

      setResponse("Server Error");
    }

  };

  return (

    <div style={{ padding: "50px" }}>

      <h1>MindPulse</h1>

      <textarea
        rows="5"
        cols="50"
        placeholder="Tell us your problem..."
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
      />

      <br />
      <br />

      <button onClick={submitProblem}>
        Find Solution
      </button>

      <h3>{response}</h3>

    </div>
  );
}

export default App;