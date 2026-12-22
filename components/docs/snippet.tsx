import { CodeBlock } from "@/components/ui/code-block";
import { highlight, type Lang } from "@/lib/highlight";

/** A code block highlighted on the server. Use it in pages, not in client components. */
export async function Snippet({
  code,
  lang = "tsx",
  name,
  className,
}: {
  code: string;
  lang?: Lang;
  name?: string;
  className?: string;
}) {
  return <CodeBlock name={name} code={code} html={await highlight(code, lang)} className={className} />;
}
