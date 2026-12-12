import FooterBanner from "@/components/darkneo/FooterBanner";
import StickyChat from "@/components/darkneo/StickyChat";
import SiteNavigation from "@/components/darkneo/SiteNavigation";
import type { ReactNode } from "react";

export default function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="w-full flex min-h-screen flex-col items-center overflow-x-hidden dot-grid">
      <SiteNavigation />
      <main className="w-full flex-1">{children}</main>
      <FooterBanner />
      <StickyChat />
    </div>
  );
}
