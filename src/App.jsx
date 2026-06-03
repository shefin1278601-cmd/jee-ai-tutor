import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";

function App() {
  const [subject, setSubject] = useState("Physics");
  const [mode, setMode] = useState("LEARN");
  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("jee-chat");
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "jee-chat",
      JSON.stringify(messages)
    );
  }, [messages]);

  const handleAsk = async () => {
    if (!question.trim()) return;

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://jee-ai-tutor.onrender.com/ask",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            question: userQuestion,
            subject,
            mode,
          }),
        }
      );

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: data.answer,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text:
            "❌ Error connecting to AI.",
        },
      ]);
    }

    setLoading(false);
  };

  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem("jee-chat");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
          }}
        >
          JEE AI Tutor 🚀
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
          }}
        >
          Built by Shefin
        </p>

        {/* Subject Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginTop: "20px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() =>
              setSubject("Physics")
            }
          >
            Physics
          </button>

          <button
            onClick={() =>
              setSubject("Chemistry")
            }
          >
            Chemistry
          </button>

          <button
            onClick={() =>
              setSubject("Maths")
            }
          >
            Maths
          </button>
        </div>

        {/* Mode Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginTop: "15px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() =>
              setMode("LEARN")
            }
          >
            Learn
          </button>

          <button
            onClick={() =>
              setMode("QUIZ")
            }
          >
            Quiz
          </button>

          <button
            onClick={() =>
              setMode("REVISION")
            }
          >
            Revision
          </button>

          <button
            onClick={() =>
              setMode("PYQ")
            }
          >
            PYQ
          </button>

          <button
            onClick={clearChat}
          >
            🗑 Clear Chat
          </button>
        </div>

        <h3
          style={{
            textAlign: "center",
          }}
        >
          Subject: {subject}
        </h3>

        <h4
          style={{
            textAlign: "center",
            color: "#94a3b8",
          }}
        >
          Mode: {mode}
        </h4>

        {/* Input */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <input
            type="text"
            placeholder={`Ask a ${subject} question...`}
            value={question}
            onChange={(e) =>
              setQuestion(
                e.target.value
              )
            }
            onKeyDown={(e) => {
              if (
                e.key === "Enter"
              ) {
                handleAsk();
              }
            }}
            style={{
              flex: 1,
              padding: "12px",
              borderRadius:
                "10px",
              border: "none",
              fontSize: "16px",
            }}
          />

          <button
            onClick={handleAsk}
          >
            {loading
              ? "Thinking..."
              : "Ask AI"}
          </button>
        </div>

        {/* Chat History */}
        <div
          style={{
            marginTop: "30px",
            display: "flex",
            flexDirection:
              "column",
            gap: "15px",
          }}
        >
          {messages.map(
            (msg, index) => (
              <div
                key={index}
                style={{
                  backgroundColor:
                    msg.role ===
                    "user"
                      ? "#2563eb"
                      : "#1e293b",
                  padding:
                    "15px",
                  borderRadius:
                    "12px",
                }}
              >
                <strong>
                  {msg.role ===
                  "user"
                    ? "You"
                    : "JEE Tutor"}
                  :
                </strong>

                <div
                  style={{
                    marginTop:
                      "10px",
                  }}
                >
                  <ReactMarkdown>
                    {msg.text}
                  </ReactMarkdown>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default App;