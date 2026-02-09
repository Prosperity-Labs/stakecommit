"use client";

import { useState } from "react";

interface SubmissionFormProps {
  selectedWeek: number;
  totalWeeks: number;
  onWeekChange: (week: number) => void;
  onSubmit: (proofText: string, links: { github?: string; demo?: string }) => void;
  isSubmitting: boolean;
  submitSuccess: boolean;
  submitHash?: string;
  explorerUrl?: string;
  error?: Error | null;
}

const MIN_CHARS = 400;

const EVALUATION_CRITERIA = [
  {
    icon: "✓",
    label: "Authenticity",
    description: "Personal voice, not AI-generated",
    minScore: 60,
  },
  {
    icon: "📊",
    label: "Depth",
    description: "Understanding, not memorization",
    minScore: 50,
  },
  {
    icon: "🛠️",
    label: "Application",
    description: "Building, not just reading",
    minScore: 50,
  },
  {
    icon: "📈",
    label: "Progress",
    description: "Growth since last week",
    minScore: 50,
  },
];

const TIPS = [
  "Write in your own voice (400+ words)",
  "Show what you learned, not what you read",
  "Include what you built or tried",
  "Describe struggles and breakthroughs",
];

export default function SubmissionForm({
  selectedWeek,
  totalWeeks,
  onWeekChange,
  onSubmit,
  isSubmitting,
  submitSuccess,
  submitHash,
  explorerUrl,
  error,
}: SubmissionFormProps) {
  const [proofText, setProofText] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [demoLink, setDemoLink] = useState("");
  const [showCriteria, setShowCriteria] = useState(false);

  const charCount = proofText.length;
  const isValid = charCount >= MIN_CHARS;
  const progress = Math.min((charCount / MIN_CHARS) * 100, 100);

  const handleSubmit = () => {
    if (!isValid) return;
    onSubmit(proofText, {
      github: githubLink || undefined,
      demo: demoLink || undefined,
    });
  };

  return (
    <div className="brutal-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black uppercase tracking-tight">
          Submit Week {selectedWeek} Proof
        </h2>
        <button
          onClick={() => setShowCriteria(!showCriteria)}
          className="brutal-btn-outline brutal-btn text-xs py-2 px-3"
        >
          {showCriteria ? "Hide" : "Show"} Criteria
        </button>
      </div>

      {/* Tips */}
      <div className="mb-6 p-4 bg-[var(--muted)] border-2 border-black">
        <p className="text-sm font-bold uppercase tracking-wide mb-2">Tips:</p>
        <ul className="grid grid-cols-2 gap-2">
          {TIPS.map((tip, i) => (
            <li key={i} className="text-sm flex items-start gap-2">
              <span className="text-green-600 font-bold">→</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Evaluation Criteria (collapsible) */}
      {showCriteria && (
        <div className="mb-6 border-2 border-black">
          <div className="bg-black text-white p-3">
            <p className="text-sm font-bold uppercase tracking-wide">
              Evaluation Criteria
            </p>
          </div>
          <div className="grid grid-cols-2 divide-x-2 divide-y-2 divide-black">
            {EVALUATION_CRITERIA.map((criterion) => (
              <div key={criterion.label} className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{criterion.icon}</span>
                  <span className="font-bold">{criterion.label}</span>
                </div>
                <p className="text-sm text-[var(--muted-foreground)]">
                  {criterion.description}
                </p>
                <p className="text-xs mt-1">Min: {criterion.minScore}/100</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Week Selector */}
      <div className="mb-4">
        <label className="block text-sm font-bold uppercase tracking-wide mb-2">
          Week
        </label>
        <div className="flex gap-2">
          {Array.from({ length: totalWeeks }).map((_, i) => (
            <button
              key={i + 1}
              onClick={() => onWeekChange(i + 1)}
              className={`flex-1 py-3 border-2 border-black font-bold transition-all ${
                selectedWeek === i + 1
                  ? "bg-black text-white"
                  : "bg-white hover:bg-[var(--muted)]"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Proof Text */}
      <div className="mb-4">
        <label className="block text-sm font-bold uppercase tracking-wide mb-2">
          What did you learn this week?
        </label>
        <textarea
          value={proofText}
          onChange={(e) => setProofText(e.target.value)}
          placeholder="This week I learned about... I built... The challenge I faced was... My breakthrough moment was..."
          className="brutal-input h-48 resize-none"
          rows={8}
        />

        {/* Character Count Progress */}
        <div className="mt-2">
          <div className="brutal-progress h-2">
            <div
              className={`brutal-progress-bar ${
                isValid ? "bg-green-600" : "bg-black"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span
              className={`text-sm font-mono ${
                isValid ? "text-green-600" : "text-[var(--muted-foreground)]"
              }`}
            >
              {charCount} / {MIN_CHARS} characters
            </span>
            {!isValid && (
              <span className="text-sm text-[var(--muted-foreground)]">
                {MIN_CHARS - charCount} more needed
              </span>
            )}
            {isValid && (
              <span className="text-sm text-green-600 font-bold">✓ Ready</span>
            )}
          </div>
        </div>
      </div>

      {/* Optional Links */}
      <div className="mb-6 grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold uppercase tracking-wide mb-2">
            GitHub Repo (optional)
          </label>
          <input
            type="url"
            value={githubLink}
            onChange={(e) => setGithubLink(e.target.value)}
            placeholder="https://github.com/..."
            className="brutal-input"
          />
        </div>
        <div>
          <label className="block text-sm font-bold uppercase tracking-wide mb-2">
            Live Demo (optional)
          </label>
          <input
            type="url"
            value={demoLink}
            onChange={(e) => setDemoLink(e.target.value)}
            placeholder="https://..."
            className="brutal-input"
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 p-4 bg-[var(--error-bg)] border-2 border-red-700">
          <p className="text-red-700 text-sm font-mono">{error.message}</p>
        </div>
      )}

      {/* Success */}
      {submitSuccess && submitHash && (
        <div className="mb-4 p-4 bg-[var(--success-bg)] border-2 border-green-700">
          <p className="text-green-700 font-bold mb-2">Proof Submitted!</p>
          {explorerUrl && (
            <a
              href={`${explorerUrl}/tx/${submitHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline hover:no-underline"
            >
              View transaction →
            </a>
          )}
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={isSubmitting || !isValid}
        className="brutal-btn w-full py-4 text-base"
      >
        {isSubmitting ? "Submitting..." : "Submit for Evaluation"}
      </button>
    </div>
  );
}
