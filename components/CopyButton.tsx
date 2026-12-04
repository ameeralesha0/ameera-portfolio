"use client";

import { useState } from "react";

export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [text, setText] = useState(label);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setText("Copied");
    } catch {
      setText("Select and copy above");
    }
    setTimeout(() => setText(label), 1800);
  }

  return (
    <button type="button" className="copy" onClick={copy}>
      {text}
    </button>
  );
}
