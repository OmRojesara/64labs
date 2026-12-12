import type { Metadata } from "next";
import SiteContent from "@/components/darkneo/SiteContent";

export const metadata: Metadata = {
  title: "Designs | 64Labs",
  description: "Explore the products and design approach behind 64Labs.",
};

export default function Designs() {
  return <SiteContent />;
}
