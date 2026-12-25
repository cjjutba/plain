/** A short page of plain rules: a title, one line and a few parts. */
export function LegalPage({ title, line, parts }: { title: string; line: string; parts: [title: string, text: React.ReactNode][] }) {
  return (
    <div className="mx-auto w-full max-w-[680px] px-5 pt-14 pb-20 sm:pt-20">
      <h1 className="text-[clamp(32px,4.4vw,48px)] leading-[1.06] font-medium tracking-[-0.035em]">{title}</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{line}</p>
      {parts.map(([heading, text]) => (
        <section key={heading} className="mt-8">
          <h2 className="text-[18px] font-medium tracking-[-0.01em]">{heading}</h2>
          <p className="mt-1.5 text-[16px] leading-relaxed text-ink-2">{text}</p>
        </section>
      ))}
    </div>
  );
}

/** A link inside the text. */
export const LEGAL_LINK = "rounded-sm text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink focus-ring";
