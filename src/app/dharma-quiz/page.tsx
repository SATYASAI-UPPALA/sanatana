"use client";
import { useRef, useState } from "react";
import { Award, Download, RotateCcw, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { getQuizQuestions, QUIZ_TOPICS, type QuizQuestion } from "@/lib/dharma-quiz-data";

type TrackId = "gita" | "epics" | "mix";

export default function DharmaQuizPage() {
  const [track, setTrack] = useState<TrackId | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [userName, setUserName] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startQuiz = (t: TrackId) => {
    setTrack(t);
    setQuestions(getQuizQuestions(t));
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const current = questions[idx];
  const trackLabel = QUIZ_TOPICS.find((t) => t.id === track)?.label ?? "Sanatana Dharma";

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.answerIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const downloadCertificate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 1200;
    const H = 820;
    canvas.width = W;
    canvas.height = H;

    // Warm parchment background
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, "#FAF1DC");
    grad.addColorStop(1, "#EDE0C4");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Ornate double border
    ctx.strokeStyle = "#A8241C";
    ctx.lineWidth = 10;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    ctx.strokeStyle = "#B08438";
    ctx.lineWidth = 3;
    ctx.strokeRect(52, 52, W - 104, H - 104);

    // Header
    ctx.textAlign = "center";
    ctx.fillStyle = "#B08438";
    ctx.font = "bold 46px Georgia, serif";
    ctx.fillText("ॐ", W / 2, 130);

    ctx.fillStyle = "#A8241C";
    ctx.font = "bold 20px Segoe UI, sans-serif";
    ctx.fillText("SANATANA — HINDU HERITAGE & WISDOM", W / 2, 178);

    ctx.fillStyle = "#2B1D14";
    ctx.font = "bold 54px Georgia, serif";
    ctx.fillText("Certificate of Dharma Wisdom", W / 2, 265);

    ctx.fillStyle = "#6B5344";
    ctx.font = "italic 24px Georgia, serif";
    ctx.fillText("This certificate is proudly presented to", W / 2, 330);

    // Recipient Name
    const nameDisplay = userName.trim() || "Dedicated Seeker";
    ctx.fillStyle = "#A8241C";
    ctx.font = "bold 58px Georgia, serif";
    ctx.fillText(nameDisplay, W / 2, 415);

    // Underline
    ctx.strokeStyle = "#B08438";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 260, 438);
    ctx.lineTo(W / 2 + 260, 438);
    ctx.stroke();

    // Achievement text
    const pct = Math.round((score / questions.length) * 100);
    ctx.fillStyle = "#2B1D14";
    ctx.font = "24px Georgia, serif";
    ctx.fillText(`for completing the ${trackLabel} Quiz`, W / 2, 495);

    ctx.fillStyle = "#1B6B6B";
    ctx.font = "bold 36px Georgia, serif";
    ctx.fillText(`Score: ${score} / ${questions.length}  (${pct}%)`, W / 2, 558);

    ctx.fillStyle = "#6B5344";
    ctx.font = "italic 20px Georgia, serif";
    const grade =
      pct >= 90 ? "Gita Jnani · Outstanding Wisdom!" : pct >= 70 ? "Dharma Sadhaka · Excellent!" : "Sincere Seeker · Keep Exploring!";
    ctx.fillText(grade, W / 2, 608);

    // Footer date & quote
    const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    ctx.fillStyle = "#6B5344";
    ctx.font = "18px Segoe UI, sans-serif";
    ctx.fillText(`Awarded on ${today}`, W / 2, 690);

    ctx.fillStyle = "#A8241C";
    ctx.font = "italic 18px Georgia, serif";
    ctx.fillText("\"Truth is One; the wise call it by many names.\" — Rigveda", W / 2, 738);

    const link = document.createElement("a");
    link.download = `sanatana-dharma-certificate-${nameDisplay.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      <canvas ref={canvasRef} className="hidden" />

      {/* Hero */}
      <div
        className="py-14 md:py-16 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #2D1810 0%, #7C2D12 55%, #4A1C0A 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-5xl mb-3">🏆</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 leading-[1.4]">
            Quiz — Dharma Test
          </h1>
          <p className="text-amber-200 text-sm md:text-base">
            How well do you know the Bhagavad Gita, Ramayana, and Mahabharata? Take a 10-question quiz and download your personalized Certificate!
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        {!track ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {QUIZ_TOPICS.map((t) => (
              <button
                key={t.id}
                onClick={() => startQuiz(t.id)}
                className="bg-theme-surface border border-theme-border rounded-3xl p-6 text-center hover:border-theme-accent hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col items-center gap-3"
              >
                <span className="text-5xl">{t.emoji}</span>
                <h2 className="text-lg font-bold text-theme-text">{t.label}</h2>
                <p className="text-xs text-theme-muted leading-relaxed">{t.desc}</p>
                <span className="mt-auto px-4 py-2 rounded-xl bg-theme-accent text-theme-accent-text text-xs font-bold">
                  Start 10 Questions →
                </span>
              </button>
            ))}
          </div>
        ) : finished ? (
          <div className="bg-theme-surface border border-theme-border rounded-3xl p-6 md:p-10 text-center space-y-6 shadow-md">
            <Award className="w-16 h-16 text-theme-accent-secondary mx-auto" />
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-theme-accent mb-1">
                {trackLabel} Completed!
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-theme-text">
                Your Score: {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
              </h2>
              <p className="text-sm text-theme-muted mt-2">
                {score >= 9
                  ? "Outstanding! You carry deep wisdom of Sanatana Dharma."
                  : score >= 7
                  ? "Wonderful knowledge! Keep studying and reflecting daily."
                  : "Great start on the spiritual path! Read the explanations and try again."}
              </p>
            </div>

            {/* Certificate Download Form */}
            <div className="max-w-md mx-auto bg-theme-bg border border-theme-border rounded-2xl p-5 space-y-3">
              <div className="text-sm font-bold text-theme-text">
                🎓 Download Your Personalized Certificate
              </div>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-2.5 rounded-xl bg-theme-surface border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />
              <button
                onClick={downloadCertificate}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm"
              >
                <Download className="w-4 h-4" /> Download PNG Certificate
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => startQuiz(track)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-theme-text hover:border-theme-accent text-sm font-semibold"
              >
                <RotateCcw className="w-4 h-4" /> Retake Quiz
              </button>
              <button
                onClick={() => setTrack(null)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-theme-accent hover:border-theme-accent text-sm font-semibold"
              >
                Choose Another Topic
              </button>
            </div>
          </div>
        ) : current ? (
          <div className="bg-theme-surface border border-theme-border rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            {/* Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-theme-muted">
                <span>
                  {trackLabel} · Question {idx + 1} of {questions.length}
                </span>
                <span className="text-theme-accent">Score: {score}</span>
              </div>
              <div className="h-2 rounded-full bg-theme-bg border border-theme-border overflow-hidden">
                <div
                  className="h-full bg-theme-accent transition-all duration-300"
                  style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <h2 className="text-xl md:text-2xl font-bold text-theme-text leading-snug">
              {current.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {current.options.map((opt, i) => {
                const isChosen = selected === i;
                const isCorrect = i === current.answerIndex;
                let cls =
                  "bg-theme-bg border-theme-border text-theme-text hover:border-theme-accent";
                if (selected !== null) {
                  if (isCorrect) cls = "bg-green-500/15 border-green-600 text-green-700 dark:text-green-300 font-semibold";
                  else if (isChosen) cls = "bg-red-500/15 border-red-500 text-red-700 dark:text-red-300";
                  else cls = "bg-theme-bg border-theme-border text-theme-muted opacity-70";
                }
                return (
                  <button
                    key={i}
                    disabled={selected !== null}
                    onClick={() => handleSelect(i)}
                    className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 text-sm flex items-center justify-between gap-3 transition-all ${cls}`}
                  >
                    <span>{opt}</span>
                    {selected !== null && isCorrect && <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />}
                    {selected !== null && isChosen && !isCorrect && <XCircle className="w-5 h-5 text-red-500 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {selected !== null && (
              <div className="bg-theme-bg border-l-4 border-theme-accent-secondary rounded-r-xl p-4 space-y-1 text-sm">
                <div className="text-xs font-bold text-theme-accent uppercase tracking-wider">
                  {current.ref}
                </div>
                <p className="text-theme-text leading-relaxed">{current.explanation}</p>
              </div>
            )}

            {/* Next / Finish */}
            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => setTrack(null)}
                className="text-xs text-theme-muted hover:text-theme-accent underline"
              >
                Exit Quiz
              </button>
              {selected !== null && (
                <button
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  {idx + 1 >= questions.length ? "See Results & Certificate" : "Next Question"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
