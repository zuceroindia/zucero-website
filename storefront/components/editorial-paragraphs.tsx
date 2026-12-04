export function EditorialParagraphs({ body }: { body: string }) {
  return body.split(/\r?\n\s*\r?\n/).filter((paragraph) => paragraph.trim()).map((paragraph, index) => (
    <p key={index} style={{ whiteSpace: "pre-line" }}>{paragraph}</p>
  ));
}
