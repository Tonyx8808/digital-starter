import { notFound } from "next/navigation";
import LessonViewer, { type Slide } from "@/components/lesson-viewer";
import modules from "@/data/modules.json";
import lessons from "@/data/lessons.json";

const decks = lessons as Record<string, Slide[]>;

export function generateStaticParams() {
  return modules.map((module) => ({ module: module.id }));
}

export default async function LessonPage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleId } = await params;
  const module = modules.find((item) => item.id === moduleId);
  const slides = decks[moduleId];
  if (!module || !slides?.length) notFound();

  return (
    <LessonViewer
      slides={slides}
      moduleId={module.id}
      moduleTitle={module.title}
    />
  );
}
