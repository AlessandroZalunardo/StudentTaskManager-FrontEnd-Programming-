"use client";

import { useEffect, useState } from "react";

// This is the title that gets passed into the counter
type StudyCounterProps = {
  title: string;
};

export default function StudyCounter({ title }: StudyCounterProps) {
  // This stores how many study sessions I completed
  const [sessions, setSessions] = useState(0);

  // This checks if the saved number has loaded first
  const [loaded, setLoaded] = useState(false);

  // This runs when the page opens
  useEffect(() => {
    // Gets the saved counter number from the browser
    const savedSessions = localStorage.getItem("studySessions");

    // If there is a saved number, put it back into sessions
    if (savedSessions) {
      setSessions(JSON.parse(savedSessions));
    }

    // Tells the program that loading is done
    setLoaded(true);
  }, []);

  // This runs whenever sessions changes
  useEffect(() => {
    // Only save after the old number has loaded
    if (loaded) {
      localStorage.setItem("studySessions", JSON.stringify(sessions));
    }
  }, [sessions, loaded]);

  // Adds 1 to the counter
  function addSession() {
    setSessions(sessions + 1);
  }

  // Puts the counter back to 0
  function resetSessions() {
    setSessions(0);
  }

  return (
    <section className="counter-card">
      <h3>{title}</h3>

      {/* Shows the current number */}
      <p className="counter-number">{sessions}</p>

      {/* Shows a different message depending on the number */}
      {sessions === 0 ? (
        <p className="message">You have not completed a study session yet.</p>
      ) : (
        <p className="message">
          You completed {sessions} study session
          {sessions === 1 ? "" : "s"}.
        </p>
      )}

      <div className="counter-buttons">
        {/* Button that adds a session */}
        <button onClick={addSession}>Complete Session</button>

        {/* Button that resets the counter */}
        <button className="reset-button" onClick={resetSessions}>
          Reset
        </button>
      </div>
    </section>
  );
}