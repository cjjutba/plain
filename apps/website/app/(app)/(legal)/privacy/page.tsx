import type { Metadata } from "next";
import Link from "next/link";

import { LEGAL_LINK, LegalPage, SupportLink } from "@/components/site/legal-page";
import { ICONS_BY_EMAIL } from "@/lib/accounts";
import { MEASURE_KEY } from "@/lib/note";
import { PARTS } from "@/lib/addresses";

export const metadata: Metadata = { title: "Privacy", description: "What Plain UI keeps about you, who helps us, and how to leave." };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      line="You can use the free kit without telling us who you are."
      parts={[
        ["Without an account", "We ask for nothing. Your browser remembers light or dark, what you last opened and searched for, and what you folded in the sidebar. That stays in your browser. It also puts \"More like this\" in order there, by what you last opened and, with an account, what you saved." + (PARTS.length ? " The docs and the icons have addresses of their own, so cookies take light or dark along to them, and your picture and initials when you are signed in." : "")],
        [
          "If you left your email",
          <>
            Before Pro was on sale there was a page to hear about it. If you left your email there, we keep it and when you left it, to write to you about Plain UI. Nothing else. To take it off, go to{" "}
            <Link href="/notify/leave" className={LEGAL_LINK}>
              Leave the list
            </Link>
            , and we delete it at once.
          </>,
        ],
        ...(ICONS_BY_EMAIL ? [["If you get the icons by email", "We use your email to send them. It goes on our list for news only if you ticked the box, and you can write to us to take it off."] as [string, string]] : []),
        ["With an account", "We keep your email, what you saved, and whether you want news. If you sign in with Google, also your name and where your picture is. If you buy Pro, also that you did."],
        ["What we send", ICONS_BY_EMAIL ? "The emails you need to sign in or use Pro, and the icons when you ask. News only if you ticked the box. Stop it in your account, or write to us if you ticked it for the icons." : "The emails you need to sign in or use Pro. News only if you ticked the box, and you can stop it in your account."],
        ["Who helps us", "Polar takes payments, makes license keys and keeps receipts. Google signs you in if you choose it, and your picture loads from there. Resend sends our emails. Cloudflare runs the site and the server, keeps the list of emails, and sees your internet address when you visit."],
        ...(MEASURE_KEY
          ? [
              [
                "What we count",
                `Which pages and items are opened, which items are saved, from which site people come, a few presses such as copying an install command or starting a checkout, the words of a search that finds nothing, errors, and which part of Pro is installed. PostHog counts it for us in the EU. It sees your internet address and browser when that is sent, and turns them into a number that changes every day. We set no cookie for it, don't know who you are and record no screen. It never gets your email, your key or what you type in a form. Our server keeps a fingerprint of a license key for a year, to know the first install from the next, and sends it to nobody. What you opened or saved is counted without your name. To be left out, turn on Do Not Track or Global Privacy Control in your browser.`,
              ] as [string, string],
            ]
          : []),
        ["Against abuse", `When you ask for a code${ICONS_BY_EMAIL ? " or the icons" : ""}, or sign in, we count the tries from your internet address and for your email. The count is deleted within about a day. When you leave your email, Cloudflare counts them for a minute.`],
        ["Cookies", `${PARTS.length ? "Otherwise only" : "Only"} with an account or a purchase. One keeps you signed in, one tells our pages that you are and if you have Pro, and one lets the browser that paid see its key. None of them follow you to other sites. Your browser also remembers your picture for the header until you sign out.`],
        ["What we don't do", "We don't sell your email or show ads. We never see your card."],
        ["How to leave", "Delete your account in its settings. Your email, your name and what you saved go at once. Polar keeps the receipts of what you bought."],
        [
          "Questions",
          <>
            Write to <SupportLink />, also to ask what we keep about you. Cloudflare passes it on to our inbox.
          </>,
        ],
      ]}
    />
  );
}
