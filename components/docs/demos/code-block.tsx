"use client";

import { CodeBlock } from "@/components/ui/code-block";

export default function CodeBlockDemo() {
  return (
    <CodeBlock
      className="w-full max-w-[400px]"
      name="app/globals.css"
      code={'@import "tailwindcss";\n@import "shadcn/tailwind.css";\n@import "../styles/plain.css";'}
    />
  );
}
