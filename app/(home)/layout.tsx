import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Veterinary Clinic in Sharjah | The Pet Doctor Center",
  description:
    "Premium veterinary care for cats, dogs, birds and exotic pets in Al Zahia, Sharjah. Consultations, vaccinations, surgery, grooming and cat boarding.",
  path: "/",
});

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
