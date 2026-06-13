"use client";

import { useState, useEffect } from "react";
import { BookOpen, HelpCircle, CheckCircle, XCircle, Award } from "lucide-react";

export function SkillCodex({ skill, onAwardXp }) {
  const [activeTab, setActiveTab] = useState("docs"); // "docs" or "quiz"
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizFeedback, setQuizFeedback] = useState("");
  const [quizScore, setQuizScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Reset quiz states when selected skill changes
  useEffect(() => {
    setCurrentQuizIndex(0);
    setSelectedOption(null);
    setQuizSubmitted(false);
    setQuizFeedback("");
    setQuizScore(0);
    setQuizCompleted(false);
    setActiveTab("docs");
  }, [skill]);

  if (!skill) return null;

  const quizQuestions = skill.quiz || [];
  const activeQuestion = quizQuestions[currentQuizIndex];

  function handleOptionSelect(idx) {
    if (quizSubmitted) return;
    setSelectedOption(idx);
  }

  function handleQuizSubmit() {
    if (selectedOption === null || quizSubmitted) return;

    const correct = selectedOption === activeQuestion.answerIndex;
    setQuizSubmitted(true);
    
    if (correct) {
      setQuizScore((s) => s + 1);
      setQuizFeedback(`Correct! ${activeQuestion.explanation}`);
      // Award XP for correct answer
      if (onAwardXp) onAwardXp(15);
    } else {
      setQuizFeedback(`Incorrect. The correct answer was: ${activeQuestion.options[activeQuestion.answerIndex]}. ${activeQuestion.explanation}`);
    }
  }

  function handleNextQuestion() {
    setSelectedOption(null);
    setQuizSubmitted(false);
    setQuizFeedback("");

    if (currentQuizIndex + 1 < quizQuestions.length) {
      setCurrentQuizIndex((idx) => idx + 1);
    } else {
      setQuizCompleted(true);
    }
  }

  return (
    <div className="flex flex-col h-full bg-zinc-950/40 rounded-2xl border border-zinc-800/80 p-5">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-4">
        <div>
          <span className="font-mono text-[10px] text-red-500 uppercase tracking-widest font-bold">Skill Codex</span>
          <h4 className="text-md font-semibold text-white mt-0.5">{skill.title}</h4>
        </div>
        
        {/* Tab Buttons */}
        <div className="flex bg-zinc-900/60 p-0.5 rounded-lg border border-zinc-800/60">
          <button
            onClick={() => setActiveTab("docs")}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              activeTab === "docs"
                ? "bg-red-950/40 text-red-400 border border-red-900/30"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Docs
          </button>
          <button
            onClick={() => setActiveTab("quiz")}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              activeTab === "quiz"
                ? "bg-red-950/40 text-red-400 border border-red-900/30"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            Quiz ({quizQuestions.length})
          </button>
        </div>
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto text-zinc-300 text-xs scrollbar-thin scrollbar-thumb-zinc-800 pr-1 max-h-[300px]">
        {activeTab === "docs" ? (
          <div className="space-y-3 leading-relaxed">
            <p className="text-zinc-400 italic mb-2">{skill.description}</p>
            {skill.doc ? (
              <div className="prose prose-invert prose-xs text-zinc-300">
                {/* Parse Markdown-like docs simply */}
                {skill.doc.split("\n\n").map((para, i) => {
                  if (para.startsWith("###")) {
                    return <h5 key={i} className="text-sm font-bold text-white mt-4 mb-2">{para.replace("###", "").trim()}</h5>;
                  }
                  if (para.startsWith("*")) {
                    return (
                      <ul key={i} className="list-disc pl-4 space-y-1 my-2">
                        {para.split("\n").map((li, j) => (
                          <li key={j}>{li.replace("*", "").trim()}</li>
                        ))}
                      </ul>
                    );
                  }
                  return <p key={i}>{para}</p>;
                })}
              </div>
            ) : (
              <p className="text-zinc-500">No documentation guide loaded for this skill yet.</p>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {quizQuestions.length === 0 ? (
              <p className="text-zinc-500 italic">No quiz trials available for this skill.</p>
            ) : quizCompleted ? (
              <div className="text-center py-6 space-y-3">
                <Award className="h-10 w-10 text-red-500 mx-auto animate-bounce" />
                <h5 className="text-sm font-semibold text-white">Trial Completed!</h5>
                <p className="text-zinc-400">
                  You scored <span className="text-red-400 font-bold">{quizScore}</span> out of {quizQuestions.length}.
                </p>
                <button
                  onClick={() => {
                    setQuizCompleted(false);
                    setCurrentQuizIndex(0);
                    setQuizScore(0);
                  }}
                  className="rounded-xl border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 px-4 py-2 hover:bg-zinc-800 transition-colors font-semibold"
                >
                  Retry Trial
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-zinc-500 text-[10px] uppercase font-mono">
                  <span>Question {currentQuizIndex + 1} of {quizQuestions.length}</span>
                  <span className="text-red-400 font-bold">+{15} XP each</span>
                </div>
                
                <p className="text-white font-medium text-sm leading-snug">
                  {activeQuestion.question}
                </p>

                <div className="space-y-2">
                  {activeQuestion.options.map((opt, oIdx) => {
                    const isSelected = selectedOption === oIdx;
                    const isCorrect = activeQuestion.answerIndex === oIdx;
                    
                    let cardStyle = "border-zinc-850 bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-zinc-750";
                    if (isSelected && !quizSubmitted) {
                      cardStyle = "border-red-500/50 bg-red-950/20 text-red-200";
                    } else if (quizSubmitted) {
                      if (isCorrect) {
                        cardStyle = "border-green-500/50 bg-green-950/20 text-green-200";
                      } else if (isSelected) {
                        cardStyle = "border-red-500/50 bg-red-950/20 text-red-200";
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={quizSubmitted}
                        onClick={() => handleOptionSelect(oIdx)}
                        className={`w-full flex items-center justify-between text-left px-4 py-2.5 rounded-xl border text-xs font-medium transition-all ${cardStyle}`}
                      >
                        <span>{opt}</span>
                        {quizSubmitted && isCorrect && <CheckCircle className="h-4 w-4 text-green-400 shrink-0 ml-2" />}
                        {quizSubmitted && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-red-400 shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="p-3 bg-zinc-900/50 rounded-xl border border-zinc-850 text-[11px] leading-relaxed text-zinc-400 animate-fadeIn">
                    <span className="font-bold block text-zinc-300 mb-0.5">
                      {selectedOption === activeQuestion.answerIndex ? "🎉 Well Done!" : "❌ Try Next Time"}
                    </span>
                    {quizFeedback}
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  {!quizSubmitted ? (
                    <button
                      disabled={selectedOption === null}
                      onClick={handleQuizSubmit}
                      className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-red-600 hover:bg-red-500 text-white disabled:opacity-40 disabled:hover:bg-red-600 transition-colors"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-200 transition-colors"
                    >
                      {currentQuizIndex + 1 < quizQuestions.length ? "Next Question" : "Finish Quiz"}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
