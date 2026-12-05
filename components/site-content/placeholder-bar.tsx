"use client"

import { useState } from "react"
import { Check, ChevronDown, Wand2 } from "lucide-react"
import { PLACEHOLDERS, placeholderValues } from "@/lib/placeholders"

/** Lists the {placeholders} usable in any text, with their current value; click one to copy it. */
export function PlaceholderBar({ config }: { config: Record<string, unknown> }) {
  const [copied, setCopied] = useState<string | null>(null)
  const values = placeholderValues(config)

  const copy = async (token: string) => {
    try {
      await navigator.clipboard.writeText(`{${token}}`)
      setCopied(token)
      window.setTimeout(() => setCopied((c) => (c === token ? null : c)), 1500)
    } catch {
      /* clipboard blocked — the token is still visible to type */
    }
  }

  return (
    <details className="group mb-3 rounded-lg border border-[#EED5CF] bg-[#FFFAF7]">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2 text-[13px] font-semibold text-[#7A4A3C]">
        <Wand2 className="h-3.5 w-3.5 text-[#B07E5E]" />
        <span className="flex-1">
          Auto-fill placeholders
          <span className="ml-2 hidden font-normal text-[#9CA3AF] sm:inline">
            type e.g. {"{brideNickname}"} in any text — it shows the current value on the site
          </span>
        </span>
        <ChevronDown className="h-4 w-4 text-[#B07E5E] transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-[#F5E4DF] p-3">
        <p className="mb-2 text-[11px] text-[#6B7280]">
          Click to copy, then paste into any field. Change the name, date or time once (Couple, Wedding, Ceremony, RSVP tabs) and every text using it updates.
        </p>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {PLACEHOLDERS.map((p) => (
            <button
              key={p.token}
              type="button"
              onClick={() => copy(p.token)}
              className="flex min-w-0 items-center gap-2 rounded-md bg-white px-2 py-1.5 text-left ring-1 ring-[#F5E4DF] hover:ring-[#B07E5E]"
              title={`Copy {${p.token}}`}
            >
              <code className="shrink-0 rounded bg-[#FCEDE8] px-1.5 py-0.5 text-[11px] font-semibold text-[#9C6B5A]">{`{${p.token}}`}</code>
              <span className="min-w-0 flex-1 truncate text-[11px] text-[#6B7280]">
                {p.label}: <span className="text-[#374151]">{values[p.token.toLowerCase()] || "—"}</span>
              </span>
              {copied === p.token && <Check className="h-3.5 w-3.5 shrink-0 text-green-600" />}
            </button>
          ))}
        </div>
      </div>
    </details>
  )
}
