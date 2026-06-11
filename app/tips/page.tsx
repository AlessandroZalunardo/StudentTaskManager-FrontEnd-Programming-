"use client";

import { useState } from "react";

type StudyTipProps = {
  tip: string;
};

function StudyTip({ tip }: StudyTipProps) {
  return <p className="study-tip">{tip}</p>;
}

export default function StudyTipsPage() {
  const tips = [
    "Study in a quiet place without distractions.",
    "Take short breaks while studying.",
    "Review your notes before going to sleep.",
    "Break large assignments into smaller tasks.",
    "Ask questions when you do not understand something.",
  ];

  const [tipNumber, setTipNumber] = useState(0);
  const [showTip, setShowTip] = useState(true);

  function showNextTip() {
    setTipNumber((tipNumber + 1) % tips.length);
  }

  return (
    <section className="card">
      <h2>Study Tips</h2>

      {showTip ? (
        <StudyTip tip={tips[tipNumber]} />
      ) : (
        <p className="message">The study tip is currently hidden.</p>
      )}

      <div className="tip-buttons">
        <button onClick={showNextTip}>Next Tip</button>

        <button onClick={() => setShowTip(!showTip)}>
          {showTip ? "Hide Tip" : "Show Tip"}
        </button>
      </div>
    </section>
  );
}