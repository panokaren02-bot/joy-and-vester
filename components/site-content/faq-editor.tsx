"use client"

import { useState } from "react"
import { ArrowDown, ArrowUp, ChevronDown, HelpCircle, Plus, Trash2, Type } from "lucide-react"
import { cn } from "@/lib/utils"
import { EyeToggle, type Json } from "@/components/site-content/fields"
import { Panel } from "@/components/site-content/details-editor"
import { BLANK_FAQ_ITEM, normalizeFaq, type FaqContent, type FaqItem } from "@/lib/faq-content"

const inputClass =
  "block w-full min-w-0 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#B07E5E]"
const labelClass = "mb-0.5 block text-[11px] font-semibold text-[#4B5563]"
const iconBtn = "flex h-7 w-7 items-center justify-center rounded-md text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#7A4A3C] disabled:opacity-30"

function Text({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <input className={inputClass} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

function Area({ label, value, onChange, rows = 3, hint }: { label: string; value: string; onChange: (v: string) => void; rows?: number; hint?: string }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      <textarea className={cn(inputClass, "resize-y")} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
      {hint && <span className="mt-1 block text-[11px] text-[#9CA3AF]">{hint}</span>}
    </label>
  )
}

function QuestionCard({
  item,
  index,
  count,
  open,
  onOpen,
  onChange,
  onMove,
  onRemove,
}: {
  item: FaqItem
  index: number
  count: number
  open: boolean
  onOpen: () => void
  onChange: (item: FaqItem) => void
  onMove: (d: number) => void
  onRemove: () => void
}) {
  const set = (patch: Partial<FaqItem>) => onChange({ ...item, ...patch })
  return (
    <div className={cn("rounded-lg border bg-white", item.hidden ? "border-dashed border-[#D1D5DB] opacity-60" : "border-[#E5E7EB]")}>
      <div className="flex items-center gap-2 px-2 py-1.5">
        <button type="button" onClick={onOpen} className="flex min-w-0 flex-1 items-center gap-2 text-left">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#FDF3EF] text-[11px] font-bold text-[#B07E5E]">{index + 1}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-[#374151]">{item.question || "New question"}</span>
            <span className="block truncate text-[11px] text-[#9CA3AF]">{item.hidden ? "Hidden" : item.answer || "No answer yet"}</span>
          </span>
          <ChevronDown className={cn("h-4 w-4 shrink-0 text-[#9CA3AF] transition-transform", open && "rotate-180")} />
        </button>
        <EyeToggle visible={!item.hidden} onToggle={() => set({ hidden: !item.hidden })} />
        <button type="button" className={iconBtn} disabled={index === 0} onClick={() => onMove(-1)} aria-label="Move up"><ArrowUp className="h-3.5 w-3.5" /></button>
        <button type="button" className={iconBtn} disabled={index === count - 1} onClick={() => onMove(1)} aria-label="Move down"><ArrowDown className="h-3.5 w-3.5" /></button>
        <button type="button" className={cn(iconBtn, "hover:text-red-600")} onClick={onRemove} aria-label="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
      </div>
      {open && (
        <div className="space-y-2.5 border-t border-[#F3F4F6] p-2.5">
          <Text label="Question" value={item.question} onChange={(v) => set({ question: v })} placeholder="e.g. How do I RSVP?" />
          <Area
            label="Answer"
            value={item.answer}
            onChange={(v) => set({ answer: v })}
            rows={6}
            hint="New lines are kept. Links: [RSVP sheet](https://…), [0917 123 4567](tel:09171234567) or [guest list](#guest-list)."
          />
        </div>
      )}
    </div>
  )
}

export function FaqEditor({ value, onChange }: { value: Json; onChange: (v: Json) => void }) {
  const f = normalizeFaq(value)
  const [open, setOpen] = useState<number | null>(null)
  const save = (patch: Partial<FaqContent>) => onChange({ ...f, ...patch } as unknown as Json)
  const setItems = (items: FaqItem[]) => save({ items })

  return (
    <div className="space-y-2">
      <Panel icon={Type} title="Header" info="faq.title" defaultOpen>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Text label="Title" value={f.title} onChange={(v) => save({ title: v })} />
          <Text label="Script line" value={f.script} onChange={(v) => save({ script: v })} placeholder="Leave empty to hide" />
          <div className="sm:col-span-2">
            <Area label="Line under the title" value={f.intro} onChange={(v) => save({ intro: v })} rows={2} />
          </div>
        </div>
      </Panel>

      <Panel icon={HelpCircle} title={`Questions (${f.items.filter((i) => !i.hidden).length} shown)`} info="faq.items" defaultOpen>
        <div className="space-y-1.5">
          {f.items.map((item, i) => (
            <QuestionCard
              key={i}
              item={item}
              index={i}
              count={f.items.length}
              open={open === i}
              onOpen={() => setOpen(open === i ? null : i)}
              onChange={(next) => setItems(f.items.map((x, j) => (j === i ? next : x)))}
              onMove={(d) => {
                const next = [...f.items]
                ;[next[i], next[i + d]] = [next[i + d], next[i]]
                setItems(next)
                setOpen(i + d)
              }}
              onRemove={() => window.confirm(`Delete “${item.question || "this question"}”?`) && setItems(f.items.filter((_, j) => j !== i))}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setItems([...f.items, { ...BLANK_FAQ_ITEM }])
            setOpen(f.items.length)
          }}
          className="mt-2 inline-flex items-center gap-1 rounded-lg border border-dashed border-[#D1D5DB] px-3 py-1.5 text-xs font-semibold text-[#B07E5E] hover:border-[#B07E5E] hover:bg-[#FDF3EF]"
        >
          <Plus className="h-3.5 w-3.5" /> Add question
        </button>
      </Panel>
    </div>
  )
}
