
import Link from "next/link";
import { contactEmail } from "@/data/company";

export default function FooterBanner() {
  return (
    <div className="w-full flex flex-col">
      <section className="w-full bg-[var(--color-lavender)] border-y-2 border-[var(--color-ink)]/20 py-24 px-4 flex flex-col items-center text-center">
        <h2 className="font-mono text-3xl md:text-5xl font-bold tracking-tight text-[var(--color-ink)] mb-4">
          Have something worth building?
        </h2>
        <p className="font-sans text-[var(--color-ink)] font-medium text-lg max-w-2xl">
          Whether you&apos;re starting from an idea or improving an existing product, let&apos;s find a useful next step.
        </p>
        
        <Link href="/contact" className="mt-8 bg-[var(--color-amber)] text-[var(--color-ink)] border-2 border-[var(--color-ink)] px-8 py-3 font-bold font-mono text-sm uppercase tracking-widest neo-shadow-ink hover:neo-shadow-ink active:shadow-none active:translate-y-1 transition-all">
          Start a Conversation
        </Link>
      </section>

      <footer className="w-full bg-[var(--color-sky)] pt-16 pb-8 px-4 md:px-8 flex flex-col border-t-2 border-[var(--color-ink)]/20">
        <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 mb-16">
          
          <div className="flex flex-col items-center text-center md:items-start md:text-left gap-4">
            <div className="flex items-center justify-center md:justify-start gap-3 font-mono text-[var(--color-ink)] text-sm font-bold uppercase tracking-widest">
              <span className="w-2.5 h-2.5 bg-[var(--color-amber)] border border-[var(--color-ink)]"></span>
              64Labs
            </div>
            <p className="font-sans text-[var(--color-ink)] opacity-80 max-w-sm text-sm leading-relaxed font-medium">
              An AI-first product company building useful software and working with teams from early product ideas through continued improvement.
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-start gap-3 font-mono text-xs uppercase tracking-widest text-[var(--color-ink)]/80 font-bold">
            <span className="text-[var(--color-amber)] mb-1">Services</span>
            <Link href="/services" className="hover:text-[var(--color-amber)] transition-colors">All services</Link>
            <Link href="/services/product-discovery" className="hover:text-[var(--color-amber)] transition-colors">Product discovery</Link>
            <Link href="/services/custom-software" className="hover:text-[var(--color-amber)] transition-colors">Custom software</Link>
            <Link href="/services/legacy-modernization" className="hover:text-[var(--color-amber)] transition-colors">Modernization</Link>
            <Link href="/services/technical-consulting" className="hover:text-[var(--color-amber)] transition-colors">Consulting</Link>
          </div>

          <div className="flex flex-col items-center sm:items-start gap-3 font-mono text-xs uppercase tracking-widest text-[var(--color-ink)]/80 font-bold">
            <span className="text-[var(--color-amber)] mb-1">Explore</span>
            <Link href="/solutions" className="hover:text-[var(--color-amber)] transition-colors">Solutions</Link>
            <Link href="/industries" className="hover:text-[var(--color-amber)] transition-colors">Industries</Link>
            <Link href="/products" className="hover:text-[var(--color-amber)] transition-colors">Products</Link>
            <Link href="/work" className="hover:text-[var(--color-amber)] transition-colors">Work</Link>
            <Link href="/blog" className="hover:text-[var(--color-amber)] transition-colors">Insights</Link>
            <Link href="/technologies" className="hover:text-[var(--color-amber)] transition-colors">Technologies</Link>
          </div>

          <div className="flex flex-col items-center sm:items-start gap-3 font-mono text-xs uppercase tracking-widest text-[var(--color-ink)]/80 font-bold">
            <span className="text-[var(--color-amber)] mb-1">Company</span>
            <Link href="/about" className="hover:text-[var(--color-amber)] transition-colors">About 64Labs</Link>
            <Link href="/team-extension" className="hover:text-[var(--color-amber)] transition-colors">Team collaboration</Link>
            <Link href="/careers" className="hover:text-[var(--color-amber)] transition-colors">Careers</Link>
            <Link href="/testimonials" className="hover:text-[var(--color-amber)] transition-colors">Client feedback</Link>
            <Link href="/contact" className="hover:text-[var(--color-amber)] transition-colors">Contact</Link>
            <a href={`mailto:${contactEmail}`} className="normal-case tracking-normal hover:text-[var(--color-amber)] transition-colors">{contactEmail}</a>
            <Link href="/privacy" className="hover:text-[var(--color-amber)] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[var(--color-amber)] transition-colors">Terms</Link>
          </div>

        </div>

        {/* Bottom: Copyright & Details */}
        <div className="max-w-[1400px] w-full mx-auto flex flex-col items-center justify-center border-t-2 border-[var(--color-ink)]/20 pt-6 font-mono text-[10px] text-[var(--color-ink)] opacity-60 uppercase tracking-widest gap-4">
          <span className="flex items-center gap-2 select-none">
            © {new Date().getFullYear()} 
            <span className="flex items-center gap-0.5">
              <span className="font-serif italic font-black text-sm text-[var(--color-amber)] normal-case">64</span>
              <span className="font-sans font-bold text-xs text-[var(--color-ink)] normal-case tracking-normal">Labs</span>
            </span>
          </span>
        </div>
      </footer>
    </div>
  );
}
