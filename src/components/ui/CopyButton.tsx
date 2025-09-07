import React, { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1400);
        } catch (e) {
          console.error(e);
        }
      }}
      className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 px-3 py-2 text-xs hover:bg-zinc-800"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}