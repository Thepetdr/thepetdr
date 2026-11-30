import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Book | The Pet Doctor, Al Zahia Sharjah",
  description:
    "Book a vet visit, grooming or cat boarding at The Pet Doctor, Villa 60, Al Zahia Boutique Villas, Sharjah. Call +971 6 557 3080 or WhatsApp us.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
