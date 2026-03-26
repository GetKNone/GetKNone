"use client";

import { useState } from "react";
import "./survey.css";

const SECTIONS = [
  {
    category: "website",
    label: "Website Performance",
    desc: "How\u2019s your Dealer\u2019s Choice website looking and working?",
    low: "Needs work",
    high: "Excellent",
  },
  {
    category: "ads",
    label: "Ad Campaign Results",
    desc: "Are the Google and Meta ads bringing in leads and calls?",
    low: "Not seeing results",
    high: "Great results",
  },
  {
    category: "communication",
    label: "Communication",
    desc: "Are we responsive and easy to reach when you need us?",
    low: "Hard to reach",
    high: "Always available",
  },
  {
    category: "value",
    label: "Overall Value for Money",
    desc: "Considering everything, is the investment worth it?",
    low: "Not worth it",
    high: "Great value",
  },
];

const TOTAL_REQUIRED = SECTIONS.length;

export default function SurveyPage() {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const filled = Object.keys(ratings).length;
  const ready = filled >= TOTAL_REQUIRED && !submitting;

  function selectRating(category: string, value: number) {
    setRatings((prev) => ({ ...prev, [category]: value }));
  }

  async function handleSubmit() {
    setSubmitting(true);

    const payload = {
      client: "Oscar Ortiz \u2014 Dealer\u2019s Choice Auto Paint",
      month: new Date().toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      }),
      ratings: { ...ratings },
      averageScore: (
        Object.values(ratings).reduce((a, b) => a + b, 0) / TOTAL_REQUIRED
      ).toFixed(1),
      comment: comment.trim() || null,
      submittedAt: new Date().toISOString(),
    };

    try {
      await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Failed to submit survey:", err);
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="survey-body">
        <div className="wrapper thank-you visible">
          <div className="check-circle">
            <svg viewBox="0 0 24 24">
              <polyline points="4 12 10 18 20 6" />
            </svg>
          </div>
          <h2>Thanks, Oscar!</h2>
          <p>
            Your feedback helps us do better work for Dealer&apos;s Choice.
            We&apos;ll review everything and follow up if needed.
          </p>
          <div className="footer" style={{ opacity: 1, marginTop: "2rem" }}>
            Powered by{" "}
            <a href="https://getknone.com" target="_blank" rel="noreferrer">
              GetKNone
            </a>
          </div>
        </div>
      </div>
    );
  }

  const remaining = TOTAL_REQUIRED - filled;

  return (
    <div className="survey-body">
      <div className="wrapper" id="surveyForm">
        <div className="header">
          <div className="badge">Monthly Check-In</div>
          <h1>
            How are we doing,
            <br />
            Oscar?
          </h1>
          <p>
            Quick feedback on your experience with{" "}
            <strong>GetKNone</strong> this month. Tap a number &mdash;{" "}
            <strong>1</strong> is the lowest, <strong>5</strong> is the best.
          </p>
        </div>

        {SECTIONS.map((section, i) => (
          <div
            key={section.category}
            className="section"
            style={{ animationDelay: `${0.1 + i * 0.1}s` }}
          >
            <div className="section-label">{section.label}</div>
            <div className="section-desc">{section.desc}</div>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`star-btn${
                    ratings[section.category] !== undefined &&
                    v <= ratings[section.category]
                      ? " selected"
                      : ""
                  }`}
                  onClick={() => selectRating(section.category, v)}
                >
                  <span className="num">{v}</span>
                </button>
              ))}
            </div>
            <div className="star-label-row">
              <span>{section.low}</span>
              <span>{section.high}</span>
            </div>
          </div>
        ))}

        <div className="comment-section">
          <label>Anything else on your mind?</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Optional — tell us what's working, what's not, or what you'd like to see next..."
          />
        </div>

        <div className="submit-wrap">
          <button
            type="button"
            className="submit-btn"
            disabled={!ready}
            onClick={handleSubmit}
          >
            {submitting ? "Submitting..." : "Submit Feedback"}
          </button>
          <div
            className="progress-hint"
            style={ready ? { color: "var(--gold)" } : undefined}
          >
            {ready
              ? "Ready to submit"
              : `${remaining} area${remaining > 1 ? "s" : ""} left to rate`}
          </div>
        </div>

        <div className="footer">
          Powered by{" "}
          <a href="https://getknone.com" target="_blank" rel="noreferrer">
            GetKNone
          </a>
        </div>
      </div>
    </div>
  );
}
