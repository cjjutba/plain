"use client"

import { useState } from "react"

import { CodeEditor, highlightVariables } from "@/components/ui/code-editor"

export function Address() {
  const [address, setAddress] = useState("{{host}}/v1/orders?key={{api_key}}&limit=20")
  const [sent, setSent] = useState("")

  return (
    <div className="w-full max-w-md">
      <CodeEditor
        singleLine
        label="Address"
        value={address}
        onValueChange={setAddress}
        highlight={highlightVariables((name) => name === "host")}
        onRun={({ value }) => setSent(value)}
      />
      <p className="mt-2 truncate text-[length:var(--fs-ui)] text-ink-2">
        {sent ? `Sent ${sent}` : "Press Enter to send. api_key is not set, so it is red."}
      </p>
    </div>
  )
}

export function Prompt() {
  const prompt = [
    "You answer questions about an order for {{shop_name}}.",
    "Keep it under three sentences and end with the order number, {{order_id}}.",
  ].join("\n\n")

  return (
    <CodeEditor
      className="w-full max-w-md"
      label="Prompt"
      wrap
      lineNumbers={false}
      defaultValue={prompt}
      highlight={highlightVariables()}
    />
  )
}

export function Body() {
  const [value, setValue] = useState('{\n  "name": "Sample shop",\n  "seats": 4,\n}')
  let problem = ""
  try {
    JSON.parse(value)
  } catch {
    problem = "This is not valid JSON."
  }
  const at = value.lastIndexOf(",")
  const marks = problem ? [{ from: at < 0 ? 0 : at, to: at < 0 ? 1 : at + 1, message: problem }] : []

  return (
    <CodeEditor
      className="w-full max-w-md"
      language="json"
      label="Request body"
      value={value}
      onValueChange={setValue}
      marks={marks}
    />
  )
}

export function LongFile() {
  const lines = Array.from({ length: 2000 }, (_, i) => `export const value${i + 1} = read("item_${i + 1}", ${i * 3}) // row ${i + 1}`)

  return <CodeEditor className="h-64 w-full max-w-md" language="js" label="Generated file" readOnly defaultValue={lines.join("\n")} />
}
