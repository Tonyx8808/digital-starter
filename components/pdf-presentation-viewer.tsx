"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";

type Props = {
  title: string;
  file: string;
};

export default function PdfPresentationViewer({ title, file }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const [slideFullscreen, setSlideFullscreen] = useState(false);
  const documentRef = useRef<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    let loadingTask: { promise: Promise<PDFDocumentProxy>; destroy: () => Promise<void> } | null = null;

    async function loadPdf() {
      try {
        setLoading(true);
        setError("");

        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        loadingTask = pdfjs.getDocument({ url: file });
        const pdf = await loadingTask.promise;

        if (cancelled) return;

        documentRef.current = pdf;
        setTotal(pdf.numPages);
        setPage(1);
      } catch {
        if (!cancelled) setError("Impossibile caricare il PDF. Verifica che il file sia presente.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadPdf();

    return () => {
      cancelled = true;
      documentRef.current = null;
      if (loadingTask) void loadingTask.destroy();
    };
  }, [file]);

  useEffect(() => {
    let cancelled = false;

    async function renderPage() {
      const pdf = documentRef.current;
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");

      if (!pdf || !canvas || !context || !total) return;

      try {
        const pdfPage = await pdf.getPage(page);
        if (cancelled) return;

        const baseViewport = pdfPage.getViewport({ scale: 1 });
        const availableWidth = Math.max(300, containerRef.current?.clientWidth ?? 1000);
        const availableHeight = Math.max(300, window.innerHeight - 190);
        const scale = Math.min(
          availableWidth / baseViewport.width,
          availableHeight / baseViewport.height,
          2
        );
        const viewport = pdfPage.getViewport({ scale });
        const ratio = window.devicePixelRatio || 1;

        canvas.width = Math.floor(viewport.width * ratio);
        canvas.height = Math.floor(viewport.height * ratio);
        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;

        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        await pdfPage.render({ canvas, canvasContext: context, viewport }).promise;
      } catch {
        if (!cancelled) setError("Errore durante la visualizzazione della diapositiva.");
      }
    }

    void renderPage();

    return () => {
      cancelled = true;
    };
  }, [page, total]);

  const goTo = useCallback((next: number) => {
    setPage(Math.max(1, Math.min(total, next)));
  }, [total]);

  const toggleFullscreen = useCallback(async () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }, []);

  useEffect(() => {
    function onFullscreenChange() {
      setSlideFullscreen(document.fullscreenElement === slideRef.current);
    }

    document.addEventListener("fullscreenchange", onFullscreenChange);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        setPage((current) => Math.min(total, current + 1));
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        setPage((current) => Math.max(1, current - 1));
      }
      if (event.key === "Home") setPage(1);
      if (event.key === "End") setPage(total);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [total]);

  const progress = total ? (page / total) * 100 : 0;

  const toggleSlideFullscreen = useCallback(async () => {
    if (!slideRef.current) return;
    if (document.fullscreenElement === slideRef.current) {
      await document.exitFullscreen();
    } else {
      await slideRef.current.requestFullscreen();
    }
  }, []);

  return (
    <main className="presentation-viewer" ref={containerRef}>
      <div className="presentation-topbar">
        <a href="/presentazioni" className="presentation-back">← Presentazioni</a>
        <div className="presentation-heading">
          <span className="presentation-kicker">DIGITAL STARTER · CITTÀ LAB</span>
          <h1>{title}</h1>
        </div>
        <button className="presentation-fullscreen" onClick={toggleFullscreen}>
          ⛶ Schermo intero
        </button>
      </div>

      <div className={`presentation-stage ${slideFullscreen ? "slide-fullscreen" : ""}`} ref={slideRef}>
        {loading && <p className="presentation-message">Caricamento presentazione...</p>}
        {error && <p className="presentation-message presentation-error">{error}</p>}
        {!loading && !error && (
          <>
            <canvas ref={canvasRef} className="presentation-canvas" aria-label={`Diapositiva ${page}`} />
            <button className="slide-zoom-button" onClick={toggleSlideFullscreen} title="Ingrandisci diapositiva">
              {slideFullscreen ? "⛶ Esci dallo schermo intero" : "⛶ Ingrandisci diapositiva"}
            </button>
          </>
        )}
      </div>

      <div className="presentation-controls">
        <button onClick={() => goTo(page - 1)} disabled={page <= 1}>← Indietro</button>
        <div className="presentation-progress-area">
          <div className="presentation-count">DIAPOSITIVA <strong>{page}</strong> / {total}</div>
          <div className="presentation-progress"><span style={{ width: `${progress}%` }} /></div>
        </div>
        <button onClick={() => goTo(page + 1)} disabled={page >= total}>Prossima →</button>
      </div>
      <p className="presentation-hint">Puoi usare anche le frecce ← → della tastiera per cambiare diapositiva.</p>
    </main>
  );
}
