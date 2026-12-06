/**
 * FAQ section (dashboard → Page Content → FAQ).
 * Answers are plain text: new lines are kept, placeholders like {weddingDate} are filled in,
 * and links are written as [text](https://…), [text](tel:0917…) or [text](#guest-list).
 */

export interface FaqItem {
  question: string
  answer: string
  hidden?: boolean
}

export interface FaqContent {
  title: string
  script: string
  /** Line under the title */
  intro: string
  items: FaqItem[]
}

export const BLANK_FAQ_ITEM: FaqItem = { question: "", answer: "" }

const RSVP_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/167DwpsEm5pAWcFG6B-bDV7osi27aF-CCtqmrcd7qSwI/edit?gid=954136006#gid=954136006"

export const DEFAULT_FAQ: FaqContent = {
  title: "Frequently Asked Questions",
  script: "Everything you need to know",
  intro: "Helpful notes so you can simply arrive, celebrate, and enjoy this new chapter with us.",
  items: [
    { question: "When is the wedding?", answer: "Our wedding will be held on {ceremonyDate} ({ceremonyDay})." },
    {
      question: "What time should I arrive for the ceremony?",
      answer: "Please arrive at {guestsTime}. The ceremony will begin promptly at {ceremonyTime}.",
    },
    {
      question: "Where will the ceremony take place?",
      answer: "Our ceremony will be held at {ceremonyLocation}, located at {ceremonyVenue}.",
    },
    {
      question: "How do I RSVP?",
      answer: `Please RSVP using the [guest list](#guest-list) on this invitation: search for your name and confirm your attendance. You may also RSVP through our [RSVP sheet](${RSVP_SHEET_URL}).\n\nPlease respond by {rsvpDeadline}.\n\nIf you have questions, please contact {rsvpCoordinator} at [0917 104 4399](tel:09171044399).`,
    },
    {
      question: 'Do we really need to RSVP? We already said "Yes" to the couple.',
      answer:
        "Yes, please. We will be needing your formal RSVP to consolidate guest details and finalize the headcount for catering and seating purposes.",
    },
    {
      question: 'Can I bring a "Plus One" to the event?',
      answer:
        "As much as we would love to accommodate all our friends and family, we have a limited number of guests. Please understand that this event is strictly by invitation only.",
    },
    {
      question: "Can I bring my child to the event?",
      answer:
        'As much as we each adore your little ones, we cannot include children at our ceremony and reception, other than those that are part of the entourage, due to constraints on our venue\'s capacity. We are looking forward to celebrating a Parents\' "Night Out" with you!',
    },
    {
      question: 'I said "No" to the RSVP but I had a change of plans—I can attend now! What should I do?',
      answer:
        "Please check with us first as we have a strict guest list. If seats become available, we will let you know as soon as possible. Please do not attend unannounced, as we may not have any available seats for you.",
    },
    {
      question: "What if I RSVP'd but cannot attend?",
      answer:
        "We would love to have you at our wedding, but we understand that there are circumstances beyond our control. However, please let us know as soon as possible so we can reallocate your seat/s.",
    },
    {
      question: "Is there parking available?",
      answer:
        "Yes, parking is available at the venue, and parking attendants, along with our coordinators, will assist you on the day.",
    },
    {
      question: "What is the dress code?",
      answer:
        "{dressCode}. {dressNote} You can find outfit inspiration and palette details in the Event Details section above.",
    },
    {
      question: "Unplugged Ceremony",
      answer:
        "EYES UP, PHONES DOWN, HEARTS OPEN.\n\nThe greatest gift you can give us during our ceremony is your presence. We respectfully request that guests refrain from taking photos or videos during the ceremony so our official photographers can capture every moment without distraction. We promise to share the beautiful photos with you afterward!\n\nOur professional photographers will be capturing every beautiful memory, and we promise to share the photos with everyone afterwards.",
    },
    {
      question: "Can I take photos or videos during the reception?",
      answer:
        "Yes! While our I DO's will be unplugged, our reception will not be. As a couple who loves photos and memories, we would love for you to capture the fun moments throughout the evening. We prepared this celebration wholeheartedly and we want everyone to enjoy it fully.",
    },
    {
      question: "When is the appropriate time to leave?",
      answer:
        "It took us some time to plan for a heartfelt wedding that everyone would hopefully enjoy. We humbly request that you celebrate with us until the program ends. Let's laugh, take pictures, sing, and have fun!",
    },
    {
      question: "What if I have dietary restrictions or allergies?",
      answer:
        "Please let us know about any dietary restrictions or allergies when you RSVP. We want to ensure everyone can enjoy the celebration comfortably.",
    },
    {
      question: "How can I help the couple have a great time during their wedding?",
      answer:
        "• Pray with us for favorable weather and the continuous blessings of our Lord as we enter this new chapter of our lives as husband and wife.\n\n• RSVP as soon as your schedule is cleared.\n\n• Dress appropriately and follow our {dressCode} dress code.\n\n• Be on time.\n\n• Stay until the end of the program.\n\n• Join the activities and enjoy!",
    },
  ],
}

export function normalizeFaq(raw: unknown): FaqContent {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<FaqContent>
  return {
    ...DEFAULT_FAQ,
    ...r,
    items: (Array.isArray(r.items) ? r.items : DEFAULT_FAQ.items).map((i) => ({ ...BLANK_FAQ_ITEM, ...i })),
  }
}

export type FaqPart = { text: string; href?: string }

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g

/** Split an answer into plain text and [text](href) links. Only http(s), tel:, mailto: and #anchors become links. */
export function parseFaqAnswer(answer: string): FaqPart[] {
  const parts: FaqPart[] = []
  let last = 0
  for (const m of answer.matchAll(LINK_RE)) {
    const [whole, text, href] = m
    const start = m.index ?? 0
    if (start > last) parts.push({ text: answer.slice(last, start) })
    parts.push(/^(https?:\/\/|tel:|mailto:|#)/i.test(href) ? { text, href } : { text: whole })
    last = start + whole.length
  }
  if (last < answer.length) parts.push({ text: answer.slice(last) })
  return parts
}
