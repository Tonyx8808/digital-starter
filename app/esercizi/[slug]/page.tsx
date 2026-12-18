import Link from "next/link";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import path from "node:path";
import mammoth from "mammoth";
import sanitizeHtml from "sanitize-html";
import ExerciseFullscreen from "@/components/exercise-fullscreen";
import { exercises } from "@/data/exercises";

export function generateStaticParams() {
  return exercises.map((exercise) => ({ slug: exercise.slug }));
}

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exercise = exercises.find((item) => item.slug === slug);

  if (!exercise) notFound();

  const documentPath = path.join(
    process.cwd(),
    "public",
    "esercizi",
    exercise.file
  );

  const documentBuffer = await readFile(documentPath);
  const result = await mammoth.convertToHtml({
    buffer: documentBuffer,
  });

  const content = sanitizeHtml(result.value, {
    allowedTags: [
      "h1", "h2", "h3", "h4", "h5", "h6",
      "p", "br", "strong", "b", "em", "i", "u",
      "ul", "ol", "li", "table", "thead", "tbody",
      "tr", "td", "th", "blockquote", "img",
    ],
    allowedAttributes: {
      img: ["src", "alt", "width", "height"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan"],
    },
    allowedSchemes: ["http", "https", "data"],
    allowedSchemesByTag: {
      img: ["http", "https", "data"],
    },
  });

  return (
    <main className="exercise-web-page">
      <div className="exercise-web-top">
        <Link href="/esercizi" className="exercise-web-back">
          <span>←</span> Tutti gli esercizi
        </Link>
        <span className="exercise-web-brand">
          DIGITAL STARTER <i /> CITTÀ LAB
        </span>
      </div>

      <header className="exercise-web-hero">
        <div className="exercise-web-hero-copy">
          <span className="exercise-web-eyebrow">
            <span className="exercise-web-dot" />
            SCHEDA DIDATTICA INTERATTIVA
          </span>
          <h1>{exercise.title}</h1>
          <p>{exercise.description}</p>
          <div className="exercise-web-meta">
            <span>11–14 ANNI</span>
            <span>VERSIONE STUDENTI</span>
            <span>SENZA SOLUZIONI</span>
          </div>
        </div>

        <div className="exercise-web-actions">
          <a
            className="exercise-web-download"
            href={`/esercizi/${exercise.file}`}
            download
          >
            <span>↓</span> Scarica Word
          </a>
          <ExerciseFullscreen />
        </div>
      </header>

      <section className="exercise-web-document" id="exercise-document">
        <div className="exercise-web-document-top">
          <div>
            <span className="exercise-web-live" />
            MATERIALE DIDATTICO ORIGINALE
          </div>
          <span>LETTURA ONLINE</span>
        </div>

        <article
          className="exercise-web-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        <footer className="exercise-web-document-footer">
          <span>DIGITAL STARTER · CITTÀ LAB</span>
          <span>IMPARA · SPERIMENTA · CREA</span>
        </footer>
      </section>

      <div className="exercise-web-bottom">
        <Link href="/esercizi">← Torna al catalogo degli esercizi</Link>
      </div>
    </main>
  );
}
