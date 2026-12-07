export default function Prose({ html, className = "" }: { html: string; className?: string }) {
  return <div className={`prose-ipsa ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
