"use client";

import { LilacAuthScreen, type LilacAuthStep } from "@/components/screens/lilac-auth-screen";
import { PlainMark } from "@/components/site/logo";

import { Asked, checkCode, later, useSteps } from "./shared";

const STEPS: { value: LilacAuthStep; label: string }[] = [
  { value: "log-in", label: "Log in" },
  { value: "two-factor", label: "2FA code" },
  { value: "backup-code", label: "Backup code" },
  { value: "passkey", label: "Passkey" },
  { value: "verify-device", label: "New device" },
  { value: "reset", label: "Reset password" },
  { value: "reset-sent", label: "Reset sent" },
  { value: "new-password", label: "New password" },
  { value: "password-changed", label: "Password changed" },
  { value: "sign-up", label: "Sign up, name" },
  { value: "sign-up-password", label: "Sign up, email" },
  { value: "verify-email", label: "Verify email" },
  { value: "email-verified", label: "Email verified" },
  { value: "company", label: "Company" },
  { value: "handle", label: "Short name" },
  { value: "set-up-code", label: "Set up 2FA" },
  { value: "backup-codes", label: "Backup codes" },
  { value: "add-passkey", label: "Add a passkey" },
  { value: "done", label: "Done" },
];

/* Sample codes. The first one gets in. */
const CODES = [
  "PLN2-7KQX-M4TD-9RWE",
  "H6VB-2NCF-8JYA-5PSG",
  "T3MD-Q9LR-4WXK-7ZHE",
  "B8FG-5YTN-2CVQ-6DJM",
  "R4KP-8XWS-3HBL-9NAF",
  "Y7CE-6MZD-5GQT-2VKR",
  "J2SH-4PBA-7FNW-8LXC",
  "N5QY-9DRG-6KEM-3TUP",
];

/* A pattern that only looks like a QR code. Yours comes from your server. */
function SampleCode() {
  const size = 25;
  const finder = (x: number, y: number) => (x < 8 || x > size - 9) && (y < 8 || y > size - 9) && !(x > size - 9 && y > size - 9);
  const cells = [];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!finder(x, y) && (x * 7 + y * 13 + x * y * 3) % 5 < 2) cells.push(`M${x} ${y}h1v1h-1z`);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} fill="#1e1e2a" shapeRendering="crispEdges">
      <path d={cells.join("")} />
      {[
        [0, 0],
        [size - 7, 0],
        [0, size - 7],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <path d="M0 0h7v7H0zm1 1v5h5V1z" fillRule="evenodd" />
          <path d="M2 2h3v3H2z" />
        </g>
      ))}
    </svg>
  );
}

function LilacAuthDemo() {
  const { from, picked, setAt, finish, picker } = useSteps(STEPS, true);

  return (
    <>
      <LilacAuthScreen
        key={picked}
        defaultStep={from}
        defaultEmail={from === "log-in" ? "" : "jo@plain.dev"}
        onStepChange={setAt}
        logo={<PlainMark small={false} className="size-7" />}
        homeHref="#"
        termsHref="#"
        privacyHref="#"
        setupKey="JBSW Y3DP EHPK 3PXP"
        qr={<SampleCode />}
        backupCodes={CODES}
        onLogIn={async ({ password }) => {
          await later();
          if (password.length < 8) return "That email and password do not match. In this demo use 8 characters or more.";
          return { next: "two-factor" };
        }}
        onCode={(code) => checkCode(code)}
        onBackupCode={async (code) => {
          await later();
          if (code !== CODES[0]) return `That code is wrong. In this demo it is ${CODES[0]}.`;
        }}
        onPasskey={() => later()}
        onCheckLink={() => later()}
        onSendLink={() => later()}
        onNewPassword={() => later()}
        onSignUp={() => later()}
        onWorkspace={() => later()}
        onSetUpCode={checkCode}
        onAddPasskey={() => later()}
        onDone={finish}
      />
      {picker}
    </>
  );
}

export default function LilacAuthScreenPreview() {
  return (
    <Asked>
      <LilacAuthDemo />
    </Asked>
  );
}
