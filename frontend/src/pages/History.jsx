import { useEffect, useState } from "react";

function History() {

  const [history, setHistory] = useState([]);

  useEffect(() => {

    fetch("http://127.0.0.1:8000/history")
      .then((response) =>
        response.json()
      )
      .then((data) =>
        setHistory(data)
      )
      .catch((error) =>
        console.error(error)
      );

  }, []);

  return (
    <div>

      <h2>
        📜 Analysis History
      </h2>

      {history.map((item) => (

        <div
          className="card"
          key={item.id}
        >

          <h3>
            {item.problem}
          </h3>

          <p>
            <strong>
              Category:
            </strong>{" "}
            {item.category}
          </p>

          <p>
            <strong>
              Emotion:
            </strong>{" "}
            {item.emotion}
          </p>

          <p>
            <strong>
              Confidence:
            </strong>{" "}
            {item.confidence}%
          </p>

        </div>

      ))}

    </div>
  );
}

export default History;