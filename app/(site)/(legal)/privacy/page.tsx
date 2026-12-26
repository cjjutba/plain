import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = { title: "Privacy", description: "What Plain keeps about you, who helps us, and how to leave." };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      line="You can use the free kit without telling us who you are."
      parts={[
        ["Without an account", "We ask for nothing. Your browser remembers light or dark, what you last opened and searched for, and what you folded in the sidebar. That stays in your browser."],
        ["With an account", "We keep your email, what you saved, and whether you want news. If you sign in with Google, also your name and where your picture is. If you buy Pro, also that you did."],
        ["What we send", "The emails you need to sign in or use Pro. News only if you ticked the box, and you can stop it in your account."],
        ["Who helps us", "Polar takes payments, makes license keys and keeps receipts. Google signs you in if you choose it, and your picture loads from there. Resend sends our emails. Vercel and Cloudflare run the site and the server, and see your internet address when you visit."],
        ["Against abuse", "When you ask for a code or sign in, we count the tries from your internet address. The count is deleted within about a day."],
        ["Cookies", "Only with an account or a purchase. One keeps you signed in, one tells our pages that you are and if you have Pro, and one lets the browser that paid see its key. None of them follow you to other sites. Your browser also remembers your picture for the header until you sign out."],
        ["What we don't do", "We don't sell your email or show ads. We never see your card."],
        ["How to leave", "Delete your account in its settings. Your email, your name and what you saved go at once. Polar keeps the receipts of what you bought."],
      ]}
    />
  );
}
