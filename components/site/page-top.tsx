/** The top of a page that lists things: what they are, one line that counts them, and a button. */
export function PageTop({ title, text, children }: { title: string; text: React.ReactNode; /** The buttons. */ children?: React.ReactNode }) {
  return (
    <header className="px-5 text-center">
      <h1 className="text-[min(8.4vw,44px)] leading-[1.1] font-medium tracking-[-0.035em] text-balance">{title}</h1>
      <p className="mt-3.5 text-[16px] leading-snug text-balance text-ink-2 sm:text-[17px]">{text}</p>
      {children && <div className="mt-6 flex flex-wrap justify-center gap-2.5">{children}</div>}
    </header>
  );
}
