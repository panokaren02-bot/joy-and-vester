"use client"

import { Fragment, useMemo, useState } from "react"
import { ChevronDown } from "lucide-react"
import { cinzel } from "@/lib/fonts"
import localFont from "next/font/local"
import { useSiteConfig } from "@/hooks/use-site-config"
import { useCornerDecorations } from "@/hooks/use-corner-decorations"
import { layeredSectionTitleSize, sectionType } from "@/lib/section-typography"
import { normalizeFaq, parseFaqAnswer } from "@/lib/faq-content"


const theSeasons = localFont({
  src: "../../Font/Fontspring-DEMO-theseasons-reg.otf",
  // Demo font: only use it for letters — punctuation/digits render as a demo glyph, so let them fall back
  declarations: [{ prop: "unicode-range", value: "U+0020, U+0041-005A, U+0061-007A" }],
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
  display: "swap",
  variable: "--font-the-seasons",
})

const aboveTheBeyond = localFont({
  src: "../../Font/above-the-beyond-script.otf",
  display: "swap",
  variable: "--font-above-beyond",
})

const CORNER_DECO_CLASS =
  "block h-auto w-auto max-w-[200px] sm:max-w-[240px] md:max-w-[280px] lg:max-w-[320px] xl:max-w-[380px]"

const palette = {
  body: "var(--color-welcome-text)",
  heading: "var(--color-welcome-navy)",
  label: "var(--color-welcome-heading)",
  accent: "var(--color-welcome-green)",
} as const

const dividerLineStyle = {
  background:
    "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-motif-deep) 38%, transparent), transparent)",
} as const

const ct = {
  label: sectionType.label,
  body: sectionType.textRelaxed,
  bodyLg: sectionType.textRelaxed,
  question: sectionType.text,
} as const

const linkClass =
  "underline font-semibold transition-colors hover:opacity-80"

const cardStyle = {
  background: "var(--color-welcome-bg)",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "color-mix(in srgb, var(--color-motif-deep) 14%, transparent)",
  boxShadow:
    "0 8px 28px color-mix(in srgb, var(--color-motif-deep) 7%, transparent), inset 0 1px 0 color-mix(in srgb, white 70%, transparent)",
} as const

function OrnamentalDivider() {
  return (
    <div className="flex items-center justify-center gap-1.5">
      <span className="h-px w-6 sm:w-10" style={dividerLineStyle} />
      <span className="h-0.5 w-0.5 rounded-full bg-motif-deep/45 sm:h-1 sm:w-1" aria-hidden />
      <span
        className="h-px w-6 sm:w-10"
        style={{
          background:
            "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-motif-deep) 38%, transparent))",
        }}
      />
    </div>
  )
}

function FaqTitle({ title, script }: { title: string; script: string }) {
  return (
    <h2
      className="welcome-title-lockup relative mx-auto w-full max-w-full text-center mt-8 sm:mt-10 md:mt-12"
      style={
        {
          "--title-size": layeredSectionTitleSize.main,
          "--script-size": layeredSectionTitleSize.script,
        } as React.CSSProperties
      }
    >
      <span
        className={`${theSeasons.className} block uppercase leading-[0.78] tracking-[0.08em] min-[400px]:tracking-[0.11em] sm:tracking-[0.13em] md:tracking-[0.14em] mt-4 pb-1 sm:mt-5 sm:pb-1.5 md:mt-6`}
        style={{
          fontSize: "var(--title-size)",
          color: "var(--color-welcome-navy)",
        }}
      >
        {title}
      </span>
      {script && (
        <>
          <span
            aria-hidden
            className={`${aboveTheBeyond.className} mx-auto block w-fit max-w-full px-1 leading-[0.88] sm:leading-[0.9] mt-2 sm:mt-2.5 md:mt-3`}
            style={{
              fontSize: "var(--script-size)",
              color: "var(--color-welcome-green)",
            }}
          >
            {script}
          </span>
          <span className="sr-only">{script}</span>
        </>
      )}
    </h2>
  )
}

function FaqLink({ text, href }: { text: string; href: string }) {
  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        className={linkClass}
        style={{ color: palette.accent }}
        onClick={(e) => {
          const target = document.getElementById(href.slice(1))
          if (!target) return
          e.preventDefault()
          target.scrollIntoView({ behavior: "smooth" })
        }}
      >
        {text}
      </a>
    )
  }
  const external = /^https?:/i.test(href)
  return (
    <a
      href={href}
      className={linkClass}
      style={{ color: palette.accent }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {text}
    </a>
  )
}

function FaqAnswer({ answer }: { answer: string }) {
  return (
    <p className={`font-goudy-italic ${ct.body} whitespace-pre-line`} style={{ color: palette.body }}>
      {parseFaqAnswer(answer).map((part, i) =>
        part.href ? <FaqLink key={i} text={part.text} href={part.href} /> : <Fragment key={i}>{part.text}</Fragment>,
      )}
    </p>
  )
}

export function FAQ() {
  const siteConfig = useSiteConfig()
  const corners = useCornerDecorations()
  const faq = useMemo(() => normalizeFaq((siteConfig as { faq?: unknown }).faq), [siteConfig])
  const faqItems = faq.items.filter((item) => !item.hidden && item.question.trim())
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      id="faq"
      className={`${theSeasons.variable} ${aboveTheBeyond.variable} relative z-10 isolate overflow-hidden pt-8 pb-8 sm:pt-10 sm:pb-10 md:pt-12 md:pb-12 lg:pt-14 lg:pb-14`}
      style={{ background: "var(--color-welcome-bg)" }}
    >
      {/* Corner decorations */}
      <div className="pointer-events-none absolute left-0 top-0 z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {corners.topLeft && <img
            loading="lazy"
            decoding="async"
          src={corners.topLeft}
          alt=""
          className={CORNER_DECO_CLASS}
        />}
      </div>
      <div className="pointer-events-none absolute right-0 top-0 z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {corners.topRight && <img
            loading="lazy"
            decoding="async"
          src={corners.topRight}
          alt=""
          className={CORNER_DECO_CLASS}
        />}
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {corners.bottomLeft && <img
            loading="lazy"
            decoding="async"
          src={corners.bottomLeft}
          alt=""
          className={CORNER_DECO_CLASS}
        />}
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {corners.bottomRight && <img
            loading="lazy"
            decoding="async"
          src={corners.bottomRight}
          alt=""
          className={CORNER_DECO_CLASS}
        />}
      </div>

      {/* Header */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 text-center @container/faq sm:px-10 md:px-12">
        <div className="mx-auto mb-5 sm:mb-6 md:mb-7">
          <OrnamentalDivider />
        </div>
        <div className="mx-auto">
          <FaqTitle title={faq.title} script={faq.script} />
        </div>
        {faq.intro && (
          <p
            className={`font-goudy-italic mx-auto mt-4 max-w-2xl px-2 sm:mt-5 md:mt-6 whitespace-pre-line ${ct.bodyLg}`}
            style={{ color: palette.body }}
          >
            {faq.intro}
          </p>
        )}
        <div className="flex items-center justify-center pt-3 sm:pt-4">
          <span className="h-px w-16 sm:w-24 md:w-32" style={dividerLineStyle} />
        </div>
      </div>

      {/* FAQ accordion */}
      <div className="relative z-20 mx-auto my-6 mb-12 max-w-3xl px-4 sm:my-8 sm:px-6 md:my-10 md:mb-20 md:px-8">
        <div
          className="relative overflow-hidden rounded-xl border backdrop-blur-xl sm:rounded-2xl"
          style={cardStyle}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/35 via-white/8 to-transparent"
            aria-hidden
          />

          <div className="relative z-20 space-y-2 p-3 sm:space-y-2.5 sm:p-4 md:p-5">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index
              const contentId = `faq-item-${index}`
              return (
                <div
                  key={index}
                  className="relative z-20 rounded-xl border transition-all duration-300"
                  style={{
                    borderColor: isOpen
                      ? "color-mix(in srgb, var(--color-welcome-green) 35%, transparent)"
                      : "color-mix(in srgb, var(--color-motif-deep) 14%, transparent)",
                    backgroundColor: "var(--color-welcome-bg-soft)",
                    boxShadow: isOpen
                      ? "0 4px 16px color-mix(in srgb, var(--color-motif-deep) 8%, transparent)"
                      : "none",
                  }}
                >
                  <button
                    onClick={() => toggleItem(index)}
                    className="group flex w-full items-center justify-between px-3 py-2.5 text-left outline-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4 sm:py-3 md:px-5"
                    style={{ outlineColor: palette.accent }}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                  >
                    <span
                      className={`${cinzel.className} ${ct.question} pr-3 font-semibold leading-snug transition-colors duration-200`}
                      style={{ color: isOpen ? palette.accent : palette.heading }}
                    >
                      {item.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`h-4 w-4 flex-shrink-0 transition-transform duration-300 sm:h-5 sm:w-5 ${isOpen ? "rotate-180" : ""}`}
                      style={{ color: isOpen ? palette.accent : palette.label }}
                      aria-hidden
                    />
                  </button>

                  <div
                    id={contentId}
                    role="region"
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className="border-t px-3 pb-3 pt-0 sm:px-4 sm:pb-4 md:px-5"
                        style={{
                          borderColor:
                            "color-mix(in srgb, var(--color-motif-deep) 14%, transparent)",
                        }}
                      >
                        <FaqAnswer answer={item.answer} />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
