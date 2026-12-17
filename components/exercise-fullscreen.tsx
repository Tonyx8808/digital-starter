"use client";

export default function ExerciseFullscreen() {
  async function toggleFullscreen() {
    const element = document.getElementById("exercise-document");
    if (!element) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await element.requestFullscreen();
    }
  }

  return (
    <button className="exercise-fullscreen-button" onClick={toggleFullscreen}>
      ⛶ Schermo intero
    </button>
  );
}
