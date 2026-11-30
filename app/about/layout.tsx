import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About The Pet Doctor | Feline-Friendly Vet in Sharjah",
  description:
    "Meet the team behind The Pet Doctor in Al Zahia, Sharjah: a calm, fear-free clinic caring for cats, dogs, birds and small pets.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
