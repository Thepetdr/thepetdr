import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Vet Consultations & Check-Ups in Sharjah | The Pet Dr",
  description:
    "Consultations, sick-pet visits and personalised treatment plans for cats, dogs, birds and small pets at The Pet Dr, Al Zahia, Sharjah.",
  path: "/services/veterinary-care",
});

export default function VeterinaryCareLayout({ children }: { children: React.ReactNode }) {
  return children;
}
