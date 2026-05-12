import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import { jsPDF } from "jspdf";

function App() {

  const [darkMode, setDarkMode] = useState(false);

  document.body.className = darkMode ? "dark-mode" : "light-mode";

  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [length, setLength] = useState("medium");


  // Text Summarization
  const summarizeText = async () => {

    try {

      setLoading(true);

      const formData = new FormData();
      formData.append("text", text);
      formData.append("length", length);

      const response = await axios.post(
        "http://127.0.0.1:8000/summarize-text/",
        formData
      );

      setSummary(response.data.summary);

    } catch (error) {

      console.log(error);
      alert("Error while summarizing text");

    } finally {

      setLoading(false);

    }
  };

  // PDF Summarization
  const summarizePDF = async () => {

    try {

      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);
      formData.append("length", length);

      const response = await axios.post(
        "http://127.0.0.1:8000/summarize-pdf/",
        formData
      );

      setSummary(response.data.summary);

    } catch (error) {

      console.log(error);
      alert("Error while summarizing PDF");

    } finally {

      setLoading(false);

    }
  };

  // Download Summary PDF
  const downloadPDF = () => {

    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.text("AI Generated Summary", 20, 20);

    // Summary text
    doc.setFontSize(12);

    const splitText = doc.splitTextToSize(summary, 170);

    doc.text(splitText, 20, 40);

    doc.save("summary.pdf");
  };

  return (
    <div className={darkMode ? "container dark" : "container"}>

      <div className="top-bar">
        <h1>AI Text Summarizer</h1>

        <button
          className="dark-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <textarea
        rows="10"
        placeholder="Enter your text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="controls">

        <select
          value={length}
          onChange={(e) => setLength(e.target.value)}
        >
          <option value="short">Short Summary</option>
          <option value="medium">Medium Summary</option>
          <option value="long">Long Summary</option>
        </select>

        <button onClick={summarizeText}>
          Summarize Text
        </button>

      </div>

      <hr />

      <div className="controls">

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <select
          value={length}
          onChange={(e) => setLength(e.target.value)}
        >
          <option value="short">Short Summary</option>
          <option value="medium">Medium Summary</option>
          <option value="long">Long Summary</option>
        </select>

        <button onClick={summarizePDF}>
          Summarize PDF
        </button>

      </div>

      {loading && (
        <p className="loading">
          Generating Summary...
        </p>
      )}

      <div className="summary-box">

        <h2>Summary</h2>

        <p>{summary}</p>

        {summary && (
          <button onClick={downloadPDF}>
            Download Summary PDF
          </button>
        )}

      </div>

    </div>
  );
}

export default App;