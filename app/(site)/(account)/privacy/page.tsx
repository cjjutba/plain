import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy", description: "What Plain keeps about you, who helps us, and how to leave." };

const PARTS: [title: string, text: string][] = [
  ["What we keep", "Your email, what you saved, and whether you want news. If you sign in with Google, also your name and where your picture is. If you buy Pro, also that you did. We don't keep your address or which browser you use."],
  ["What we send", "The emails you need to sign in or use Pro. News only if you ticked the box, and each one has a link to stop."],
  ["Who helps us", "Polar takes payments, makes license keys and keeps receipts. Google signs you in if you choose it, and your picture loads from there. Resend sends our emails. Cloudflare runs the server."],
  ["Cookies", "One keeps you signed in, one tells the page that you are, and one lets the browser that paid see its key. None of them follow you to other sites. Your browser also remembers your picture for the header until you sign out."],
  ["What we don't do", "We don't sell your email or show ads. We never see your card."],
  ["How to leave", "Delete your account in its settings. Your email, your name and what you saved go at once. Polar keeps the receipts of what you bought."],
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-[680px] px-5 pt-14 pb-20 sm:pt-20">
      <h1 className="text-[clamp(34px,5vw,56px)] leading-[1.04] font-semibold tracking-[-0.035em]">Privacy</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-ink-2">You can use the free kit without telling us who you are.</p>
      {PARTS.map(([title, text]) => (
        <section key={title} className="mt-8">
          <h2 className="text-[18px] font-semibold tracking-[-0.01em]">{title}</h2>
          <p className="mt-1.5 text-[16px] leading-relaxed text-ink-2">{text}</p>
        </section>
      ))}
    </div>
  );
}
