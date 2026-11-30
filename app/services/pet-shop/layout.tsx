import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pet Shop in Sharjah: Food, Treats & Supplies | The Pet Dr",
  description:
    "Curated food, treats, toys and everyday essentials for cats and dogs at The Pet Dr's pet shop in Al Zahia, Sharjah. Visit us today.",
  path: "/services/pet-shop",
});

export default function PetShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
