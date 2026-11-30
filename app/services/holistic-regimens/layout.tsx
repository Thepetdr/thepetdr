import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Holistic Pet Care in Sharjah | The Pet Dr",
  description:
    "Natural wellness plans that support recovery, comfort and long-term health, alongside veterinary care at The Pet Dr in Al Zahia, Sharjah.",
  path: "/services/holistic-regimens",
});

export default function HolisticRegimensLayout({ children }: { children: React.ReactNode }) {
  return children;
}
