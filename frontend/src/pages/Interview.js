import React, { useState } from "react";
import axios from "axios";
import "../css/Interview.css";

function Interview() {
  const email = localStorage.getItem("userEmail");
  const role = localStorage.getItem("role");

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [response, setResponse] = useState("");

  // START INTERVIEW
  const startInterview = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/interview/start",
        null,
        {
          params: { email, role },
        }
      );

      setQuestion(res.data);
      setResponse("");
      setAnswer("");
    } catch (err) {
      alert("Error starting interview");
    }
  };

  // SUBMIT ANSWER
  const submitAnswer = async () => {
    try {
      if (!answer || answer.trim() === "") {
        alert("Please speak or type answer first");
        return;
      }

      const res = await axios.post(
        "http://localhost:8080/interview/answer",
        null,
        {
          params: { email, question, answer },
        }
      );

      // SAFE RESPONSE HANDLING (VERY IMPORTANT)
      const aiText =
        res.data?.choices?.[0]?.message?.content ||
        res.data?.content ||
        res.data;

      setResponse(aiText);
      setAnswer("");
    } catch (err) {
      console.log(err);
      alert("Error submitting answer");
    }
  };

  // VOICE INPUT
  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;

      // APPEND VOICE TO TEXTAREA
      setAnswer((prev) => prev + " " + text);
    };

    recognition.onerror = (err) => {
      console.log(err);
    };
  };

  return (
    <div className="page-center">

      <div className="interview-box">

        <h2>AI Interview</h2>

        <p><b>Role:</b> {role}</p>

        <button className="start-btn" onClick={startInterview}>
          Start Interview
        </button>

        <div className="question-box">
          {question || "Click Start to begin"}
        </div>

        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type or speak your answer..."
        />

        <div>
          <button className="voice-btn" onClick={startVoice}>
            Speak
          </button>

          <button className="submit-btn" onClick={submitAnswer}>
            Submit
          </button>
        </div>

        <h3>AI Feedback</h3>

        <div className="feedback">
          {response || "No feedback yet"}
        </div>

      </div>
    </div>
  );
}

export default Interview;