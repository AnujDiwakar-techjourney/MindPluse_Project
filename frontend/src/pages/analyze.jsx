import { useState } from "react";
import jsPDF from "jspdf";

function Analyze() {

  const [problem,
    setProblem] =
    useState("");

  const [result,
    setResult] =
    useState(null);

  const [loading,
    setLoading] =
    useState(false);

  const analyzeProblem =
    async () => {

      if (
        !problem.trim()
      ) {

        alert(
          "Please enter a problem."
        );

        return;
      }

      try {

        setLoading(true);

        const response =
          await fetch(
            "http://127.0.0.1:8000/analyze",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body:
                JSON.stringify({
                  text: problem
                })

            }
          );

        const data =
          await response.json();

        setResult(data);

      } catch (
        error
      ) {

        console.error(
          error
        );

        alert(
          "Backend connection failed."
        );

      } finally {

        setLoading(false);

      }

    };

  const downloadPDF =
    () => {

      if (!result)
        return;

      const doc =
        new jsPDF();

      doc.setFontSize(
        18
      );

      doc.text(
        "MindPulse AI Report",
        20,
        20
      );

      doc.setFontSize(
        12
      );

      doc.text(
        `Problem: ${result.problem}`,
        20,
        40
      );

      doc.text(
        `Category: ${result.category}`,
        20,
        55
      );

      doc.text(
        `Emotion: ${result.emotion}`,
        20,
        70
      );

      doc.text(
        `Confidence: ${result.confidence}%`,
        20,
        85
      );

      let y = 100;

      doc.text(
        "AI Advice:",
        20,
        y
      );

      y += 15;

      const text =
        doc.splitTextToSize(
          result.ai_advice ||
            "",
          160
        );

      doc.text(
        text,
        20,
        y
      );

      doc.save(
        "MindPulse_Report.pdf"
      );
    };

  return (

    <div>

      <div className="card">

        <h2>
          Describe Your
          Problem
        </h2>

        <textarea
          rows="6"
          placeholder="Example: I am worried about placements..."
          value={problem}
          onChange={(
            e
          ) =>
            setProblem(
              e.target.value
            )
          }
        />

        <button
          onClick={
            analyzeProblem
          }
        >

          {loading
            ? "🔄 Analyzing..."
            : "🚀 Analyze"}

        </button>

      </div>

      {result && (

        <div className="card">

          <h2>
            📋 Analysis
            Result
          </h2>

          <p>

            <strong>
              Problem:
            </strong>

            {" "}

            {result.problem}

          </p>

          <p>

            <strong>
              Category:
            </strong>

            {" "}

            {result.category}

          </p>

          <p>

            <strong>
              Emotion:
            </strong>

            {" "}

            {result.emotion}

          </p>

          <p>

            <strong>
              Confidence:
            </strong>

            {" "}

            {result.confidence}%

          </p>

          <h3>
            ✅ Advice
          </h3>

          <ul>

            {result.advice?.map(
              (
                item,
                index
              ) => (

                <li
                  key={index}
                >
                  {item}
                </li>

              )
            )}

          </ul>

          <div
            className="ai-advice"
          >

            <h3>
              🤖 Gemini AI
              Guidance
            </h3>

            <pre>
              {
                result.ai_advice
              }
            </pre>

          </div>

          <h3>
            🔍 Similar
            Problems
          </h3>

          <ul>

            {result.similar_problems
              ?.filter(
                (
                  item
                ) =>
                  item &&
                  item.trim()
              )
              .map(
                (
                  item,
                  index
                ) => (

                  <li
                    key={index}
                  >
                    {item}
                  </li>

                )
              )}

          </ul>

          <button
            onClick={
              downloadPDF
            }
          >
            📄 Download PDF
            Report
          </button>

        </div>

      )}

    </div>

  );
}

export default Analyze;