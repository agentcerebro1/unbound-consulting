interface ProseProps {
  html: string;
}

export function Prose({ html }: ProseProps) {
  return (
    <div
      className="prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
