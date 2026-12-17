import { notFound } from "next/navigation";
import PdfPresentationViewer from "@/components/pdf-presentation-viewer";
import { presentations } from "@/data/presentations";

export function generateStaticParams() {
  return presentations.map((item) => ({ slug: item.slug }));
}

export default async function PresentationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const presentation = presentations.find((item) => item.slug === slug);

  if (!presentation) notFound();

  return (
    <PdfPresentationViewer
      title={presentation.title}
      file={`/presentazioni/${presentation.file}`}
    />
  );
}
