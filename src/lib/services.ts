/**
 * The four services, in revenue order.
 *
 * Shared because they appear twice — as the cards the note splits into, and
 * as the list on /services. One definition means the note can never split
 * into a different set than the page it hands off to.
 */

export type Service = {
  n: string;
  title: string;
  line: string;
  href: string;
  featured?: boolean;
};

export const SERVICES: Service[] = [
  {
    n: "01",
    title: "Voice agents",
    line: "Answers, qualifies, books. In your own voice if you want it.",
    href: "/voice-agents",
    featured: true,
  },
  {
    n: "02",
    title: "Q&A over your data",
    line: "Ask your database, docs, or listings a question. Get a real answer.",
    href: "/services",
  },
  {
    n: "03",
    title: "Email summarisers",
    line: "The inbox reads itself and tells you only what needs you.",
    href: "/services",
  },
  {
    n: "04",
    title: "Content workflows",
    line: "Draft, repurpose, and schedule without a content hire.",
    href: "/services",
  },
];
