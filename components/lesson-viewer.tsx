"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export type Slide = {
  number: number;
  sourceSlide: number;
  title: string;
  fact: string | null;
  content: string[];
  checkpoint: boolean;
};

export default function LessonViewer({
  slides,
  moduleId,
  moduleTitle,
}: {
  slides: Slide[];
  moduleId: string;
  moduleTitle: string;
}) {
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewerRef = useRef<HTMLElement>(null);

  const slide = slides[current];

  const previous = () => setCurrent((n) => Math.max(0, n - 1));
  const next = () => setCurrent((n) => Math.min(slides.length - 1, n + 1));

  const toggleFullscreen = async () => {
    if (!viewerRef.current) return;

    try {
      if (!document.fullscreenElement) {
        await viewerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Impossibile attivare lo schermo intero:", error);
    }
  };

  useEffect(() => {
    const updateFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === viewerRef.current);
    };

    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("button, a, input, textarea, select")) return;

      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        next();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      }

      if (event.key === "Home") setCurrent(0);
      if (event.key === "End") setCurrent(slides.length - 1);

      if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        void toggleFullscreen();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [slides.length]);

  const progress = ((current + 1) / slides.length) * 100;

  return (
    <main ref={viewerRef} className="page-wrap lesson-page lesson-viewer">
      <div className="lesson-topline">
        <Link href={`/moduli/${moduleId}`} className="back-link">
          ← Torna al modulo
        </Link>

        <div className="lesson-heading-actions">
          <span className="eyebrow">LEZIONE DIGITALE · {moduleTitle}</span>
          <button
            type="button"
            className="fullscreen-button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Esci dallo schermo intero" : "Attiva schermo intero"}
            title={isFullscreen ? "Esci dallo schermo intero (Esc)" : "Schermo intero (F)"}
          >
            {isFullscreen ? "⛶ Esci" : "⛶ Schermo intero"}
          </button>
        </div>
      </div>

      <div className="lesson-progress">
        <div className="progress-meta">
          <span>
            DIAPOSITIVA {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <span>{Math.round(progress)}% completato</span>
        </div>
        <div className="progress-track">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <section
        className={`slide-stage ${slide.checkpoint ? "is-checkpoint" : ""}`}
        key={`${moduleId}-${current}`}
      >
        <div className="slide-orb slide-orb-a" />
        <div className="slide-orb slide-orb-b" />

        <div className="slide-content">
          <div className="slide-kicker">
            <span className="live-dot" />
            {slide.checkpoint
              ? "FERMATI · RAGIONA · RISPONDI"
              : `DIGITAL STARTER · MODULO ${moduleId}`}
          </div>

          <h1>{slide.title}</h1>

          {slide.fact && (
            <div className="fact-card">
              <span>LO SAPEVI?</span>
              <p>{slide.fact}</p>
            </div>
          )}

          <div className="slide-copy">
            {slide.content.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 20)}`}>{paragraph}</p>
            ))}
          </div>

          {slide.checkpoint && (
            <div className="checkpoint-note">
              <strong>Checkpoint</strong>
              <span>
                Confrontati con il gruppo e prova a spiegare la risposta con parole tue.
              </span>
            </div>
          )}
        </div>

        <div className="slide-index">{String(current + 1).padStart(2, "0")}</div>
      </section>

      <div className="lesson-controls">
        <button
          type="button"
          className="control-button secondary"
          onClick={previous}
          disabled={current === 0}
        >
          ← Indietro
        </button>

        <div className="keyboard-hint">
          ← → Naviga · F Schermo intero · Esc Esci
        </div>

        {current === slides.length - 1 ? (
          <Link href={`/moduli/${moduleId}`} className="control-button primary">
            Fine lezione ✓
          </Link>
        ) : (
          <button type="button" className="control-button primary" onClick={next}>
            Prossima <span>→</span>
          </button>
        )}
      </div>
    </main>
  );
}
