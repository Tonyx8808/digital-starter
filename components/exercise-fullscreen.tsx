"use client";

import { useEffect, useState } from "react";

export default function ExerciseFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const update = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, []);

  async function toggleFullscreen() {
    const element = document.querySelector(".exercise-web-page");

    if (!element) {
      console.error("Contenitore esercizio non trovato.");
      return;
    }

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await element.requestFullscreen();
      }
    } catch (error) {
      console.error("Impossibile attivare lo schermo intero:", error);
    }
  }

  return (
    <button
      type="button"
      className="exercise-fullscreen-button"
      onClick={toggleFullscreen}
      aria-label={isFullscreen ? "Esci dallo schermo intero" : "Attiva schermo intero"}
    >
      {isFullscreen ? "⛶ Esci da schermo intero" : "⛶ Schermo intero"}
    </button>
  );
}
