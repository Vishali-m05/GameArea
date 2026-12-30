import React, { useMemo, useState } from "react";
import "./CuteQuiz.css";

const questions = [
  { question: "What do you usually do first in the morning?", options: ["Check phone", "Go back to sleep", "Drink water", "Plan the day"] },
  { question: "Your favorite type of movie?", options: ["Comedy", "Romance", "Action", "Thriller"] },
  { question: "What’s your comfort food?", options: ["Pizza", "Biryani", "Chocolate", "Ice cream"] },
  { question: "Your ideal weekend is?", options: ["Sleeping all day", "Hanging out with friends", "Traveling somewhere", "Staying home and relaxing"] },
  { question: "Pick a color vibe:", options: ["Blue", "Black", "Yellow", "Red"] },
  { question: "What do you usually do when you’re stressed?", options: ["Sleep", "Listen to music", "Talk to someone", "Eat something"] },
  { question: "What’s more important to you?", options: ["Money", "Peace", "Success", "Love"] },
  { question: "Your favorite time of the day?", options: ["Morning", "Afternoon", "Evening", "Night"] },
  { question: "Would you rather:", options: ["Travel alone", "Travel with friends", "Stay home and chill", "Go on an adventure"] },
  { question: "What kind of person are you?", options: ["Funny", "Calm", "Talkative", "Quiet observer"] },
  { question: "When we talk for a long time, what usually happens?", options: ["We laugh a lot", "We go into deep talks", "We tease each other", "Time just flies"] },
  { question: "What kind of moment feels most 'us'?", options: ["Late-night chats", "Silent moments", "Funny arguments", "Random updates"] },
  { question: "If we are stuck somewhere together, what would we do?", options: ["Make fun of it", "Plan calmly", "Panic then laugh", "Turn it into adventure"] },
  { question: "What do you think we do best together?", options: ["Talk nonsense", "Support each other", "Argue & stay fine", "Understand silently"] },
  { question: "At the end of the day, this bond feels like:", options: ["Comfort", "Fun chaos", "Understanding", "Unexplainable"] },
];

const resultMessages = [
  "💙 You're calm, thoughtful, and deep.",
  "🖤 You're emotional, caring, and soft.",
  "💛 You're energetic, fun, and lively!",
  "❤️ You're intense, passionate, and bold!",
];

const CuteQuiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [showConfirm, setShowConfirm] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
  const [participantName, setParticipantName] = useState("");
  const [whatsAppNumber, setWhatsAppNumber] = useState("");
  const [shareError, setShareError] = useState("");

  const result = useMemo(() => {
    const counts = [0, 0, 0, 0];
    answers.forEach((answer) => { if (answer !== null) counts[answer] += 1; });
    return resultMessages[counts.indexOf(Math.max(...counts))];
  }, [answers]);

  const answeredCount = answers.filter((answer) => answer !== null).length;
  const answerRows = questions.map((item, index) => ({
    question: item.question,
    answer: answers[index] === null ? "Not answered" : item.options[answers[index]],
  }));

  const handleAnswer = (index) => {
    setAnswers((previous) => previous.map((answer, questionIndex) => questionIndex === currentQ ? index : answer));
  };

  const nextQuestion = () => {
    if (answers[currentQ] === null) return;
    if (currentQ < questions.length - 1) setCurrentQ((previous) => previous + 1);
    else setShowConfirm(true);
  };

  const shareOnWhatsApp = () => {
    const digits = whatsAppNumber.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setShareError("Enter a valid WhatsApp number with country code (10–15 digits).");
      return;
    }
    setShareError("");
    const lines = [
      "💌 GAMEAREA – QUIZ RESPONSE SHEET",
      `Name: ${participantName.trim() || "Participant"}`,
      `Date: ${new Date().toLocaleDateString()}`,
      "",
      ...answerRows.map((row, index) => `Q${index + 1}. ${row.question}\nAnswer: ${row.answer}`),
      "",
      `Personality result: ${result}`,
      "Completed using GameArea 💗",
    ];
    const url = `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="quiz-container">
      {!showConfirm && !showFinal && (
        <section className="quiz-card">
          <p className="quiz-eyebrow">GAMEAREA · CUTE QUIZ</p>
          <div className="progress-bar"><div className="progress" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} /></div>
          <h2 className="question">{questions[currentQ].question}</h2>
          <div className="options">
            {questions[currentQ].options.map((option, index) => (
              <button type="button" key={option} className={`option-btn ${answers[currentQ] === index ? "selected" : ""}`} aria-pressed={answers[currentQ] === index} onClick={() => handleAnswer(index)}>
                {option}
              </button>
            ))}
          </div>
          <div className="quiz-navigation">
            <button type="button" className="quiz-secondary" onClick={() => setCurrentQ((previous) => Math.max(0, previous - 1))} disabled={currentQ === 0}>← Back</button>
            <button type="button" className="quiz-primary" onClick={nextQuestion} disabled={answers[currentQ] === null}>{currentQ === questions.length - 1 ? "Finish" : "Next →"}</button>
          </div>
          <p className="count">Question {currentQ + 1} of {questions.length} · {answeredCount} answered</p>
        </section>
      )}

      {showConfirm && !showFinal && (
        <section className="result-card">
          <h2>Ready to submit your answers? 💌</h2>
          <p>You answered {answeredCount} of {questions.length} questions.</p>
          <div className="quiz-navigation">
            <button className="quiz-secondary" onClick={() => setShowConfirm(false)}>Go back</button>
            <button className="quiz-primary" onClick={() => setShowFinal(true)}>Submit answers ✨</button>
          </div>
        </section>
      )}

      {showFinal && (
        <section className="response-sheet">
          <div className="response-heading">
            <p className="quiz-eyebrow">GAMEAREA</p>
            <h1>Quiz Response Sheet</h1>
            <p className="response-subtitle">Your answers, all in one place 💗</p>
          </div>
          <div className="participant-field no-print">
            <label htmlFor="participant-name">Your name (optional)</label>
            <input id="participant-name" value={participantName} onChange={(event) => setParticipantName(event.target.value)} placeholder="Enter your name" />
          </div>
          <div className="response-meta"><span><strong>Quiz:</strong> Cute Quiz</span><span><strong>Date:</strong> {new Date().toLocaleDateString()}</span></div>
          <div className="personality-result"><span>Your personality result</span><strong>{result}</strong></div>
          <div className="answer-review">
            <h2>Selected answers</h2>
            {answerRows.map((row, index) => (
              <div className="answer-row" key={row.question}>
                <span className="answer-number">{index + 1}</span>
                <div><p className="answer-question">{row.question}</p><p className="answer-value">{row.answer}</p></div>
              </div>
            ))}
          </div>
          <div className="response-actions no-print">
            <button type="button" className="quiz-primary" onClick={() => window.print()}>Print / Save as PDF</button>
            <div className="whatsapp-share">
              <label htmlFor="whatsapp-number">Recipient WhatsApp number</label>
              <input id="whatsapp-number" type="tel" inputMode="tel" autoComplete="tel" value={whatsAppNumber} onChange={(event) => setWhatsAppNumber(event.target.value)} placeholder="e.g. +91 9876543210" />
              <p className="field-hint">Include country code. The number is used to open the WhatsApp chat.</p>
              {shareError && <p className="share-error" role="alert">{shareError}</p>}
              <button type="button" className="whatsapp-button" onClick={shareOnWhatsApp}>Share response sheet on WhatsApp</button>
            </div>
            <button type="button" className="quiz-secondary restart-button" onClick={() => { setCurrentQ(0); setAnswers(Array(questions.length).fill(null)); setShowConfirm(false); setShowFinal(false); setParticipantName(""); setWhatsAppNumber(""); }}>Restart quiz</button>
          </div>
          <p className="response-footnote">This is a personality-style quiz, so it shows your selected answers and result rather than a right/wrong score.</p>
        </section>
      )}
    </main>
  );
};

export default CuteQuiz;
