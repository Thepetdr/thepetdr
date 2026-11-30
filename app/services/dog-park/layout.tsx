import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Dog Park & Dog Pools in Sharjah | The Pet Dr",
  description:
    "Let your dog play, swim and socialise at The Pet Dr's dog park and pools in Al Zahia, Sharjah. Plan your first visit today.",
  path: "/services/dog-park",
});

export default function DogParkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
