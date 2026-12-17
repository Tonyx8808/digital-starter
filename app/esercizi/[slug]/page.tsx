import Link from "next/link";
import ExerciseFullscreen from "@/components/exercise-fullscreen";
import { notFound } from "next/navigation";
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

  return (
    <main className="exercise-document-page">
      <div className="exercise-document-top">
        <Link href="/esercizi" className="exercise-back">← Torna agli esercizi</Link>
        <span className="exercise-document-kicker">DIGITAL STARTER · CITTÀ LAB</span>
      </div>

      <section className="exercise-document-heading">
        <div>
          <span className="section-label">SCHEDA OPERATIVA</span>
          <h1>{exercise.title}</h1>
          <p>{exercise.description}</p>
        </div>
        <a className="exercise-download" href={`/esercizi/${exercise.file}`} download>
          <span aria-hidden="true">↓</span> Scarica Word
        </a>
      </section>

      <section className="exercise-pdf-shell" id="exercise-document">
        <div className="exercise-pdf-toolbar">
          <span><span className="live-dot" /> DOCUMENTO ORIGINALE</span>
          <div className="exercise-pdf-actions">
            <span>Formato PDF · Lettura online</span>
            <ExerciseFullscreen />
          </div>
        </div>
        <iframe
          className="exercise-pdf-frame"
          src={`/esercizi/pdf/${exercise.pdf}#view=FitH`}
          title={`Documento esercizi ${exercise.title}`}
        />
      </section>
    </main>
  );
}
