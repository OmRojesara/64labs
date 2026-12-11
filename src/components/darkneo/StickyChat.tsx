"use client";

import { MessageSquare, Link, Globe, X } from "lucide-react";
import { useState } from "react";

export default function StickyChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 flex flex-col items-end gap-4">
      
      {/* The Popup Menu */}
      {isOpen && (
        <div className="neo-shadow flex flex-col gap-2 border border-[var(--color-ink)]/15 bg-[var(--color-ivory)] p-4 animate-in slide-in-from-bottom-2 fade-in duration-200">
          <a 
            href="https://linkedin.com/company/64labs" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-transparent px-4 py-2 font-mono text-sm font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] hover:bg-[var(--color-sage)]"
          >
            <Link className="w-4 h-4" />
            LinkedIn
          </a>
          <a 
            href="https://instagram.com/64labs" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 border border-transparent px-4 py-2 font-mono text-sm font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] hover:bg-[var(--color-sage)]"
          >
            <Globe className="w-4 h-4" />
            Instagram
          </a>
        </div>
      )}

      {/* The Square Sticky Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="neo-shadow-hover flex h-14 w-14 items-center justify-center border border-[var(--color-ink)]/20 bg-[var(--color-ivory)] text-[var(--color-ink)] transition-all"
        aria-label={isOpen ? "Close social links" : "Open social links"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageSquare className="h-6 w-6 text-[var(--color-terracotta)]" />
        )}
      </button>

    </div>
  );
}
