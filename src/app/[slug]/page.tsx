import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactForm from "@/components/darkneo/ContactForm";
import MarketingPage from "@/components/darkneo/MarketingPage";
import type { MarketingCard } from "@/components/darkneo/MarketingPage";
import SiteFrame from "@/components/darkneo/SiteFrame";
import { industries, serviceGroups, solutions, technologyAreas } from "@/data/company";

type PageDefinition = {
  eyebrow: string;
  title: string;
  intro: string;
  cards?: MarketingCard[];
  note?: string;
  callout?: {
    title: string;
    description: string;
    href?: string;
    action?: string;
  };
};

const serviceCards = serviceGroups.flatMap((group) =>
  group.services.map((service) => ({
    title: service.title,
    description: service.summary,
    href: `/services/${service.slug}`,
    label: group.title,
  })),
);

const pages: Record<string, PageDefinition> = {
  services: {
    eyebrow: "Services",
    title: "Product engineering for the work ahead.",
    intro: "Build a new product, improve one already in use, or make a careful change to the systems your team depends on.",
    cards: serviceCards,
    callout: {
      title: "Not sure where to start?",
      description: "Share the challenge, the context, and what a useful next step would look like.",
      href: "/contact",
    },
  },
  solutions: {
    eyebrow: "Solutions",
    title: "Make the next product decision easier.",
    intro: "Different teams face different constraints. We focus on the product or engineering problem first, then shape a practical path forward.",
    cards: solutions.map((solution) => ({ ...solution, label: "Product pathway" })),
    note: "These are common starting points, not fixed packages. The right scope depends on your users, systems, and goals.",
    callout: {
      title: "Talk through your challenge",
      description: "We can help turn a broad problem into a set of clear options and next steps.",
      href: "/contact",
    },
  },
  industries: {
    eyebrow: "Industries",
    title: "Software shaped around its real-world context.",
    intro: "We approach each project by learning how people work, what the system must do, and where a better digital experience can help.",
    cards: industries.map((industry) => ({ ...industry, label: "Area of interest" })),
    note: "These areas describe problems we are interested in solving. They are not a client list or a claim of past industry engagements.",
    callout: {
      title: "Have a different context?",
      description: "Tell us what makes your users, workflows, or systems unique.",
      href: "/contact",
    },
  },
  products: {
    eyebrow: "Products",
    title: "Products start with a problem worth solving.",
    intro: "64Labs is focused on building useful software products and helping teams take promising ideas into real-world use.",
    cards: [
      { title: "Product discovery", description: "Identify the user, need, and smallest valuable first release.", label: "Explore" },
      { title: "Product engineering", description: "Shape the experience and build the core workflows around real use.", label: "Create" },
      { title: "Product evolution", description: "Use feedback and learning to decide what should improve next.", label: "Improve" },
    ],
    note: "There are no public in-house product launches to showcase yet. We will add named products here when there is verified material to share.",
    callout: {
      title: "Have an idea in progress?",
      description: "We can help you pressure-test it, find a first release, and plan the work.",
      href: "/contact",
    },
  },
  work: {
    eyebrow: "Work",
    title: "Show the work. Share the outcomes. Get permission first.",
    intro: "A useful case study explains the original problem, the decisions made, and what changed for the people using the product.",
    note: "No client case studies are published on this site yet. We will only add projects, client names, images, and outcome metrics after they are verified and approved for publication.",
    callout: {
      title: "Discuss a project",
      description: "Tell us what you are building or where an existing product needs attention.",
      href: "/contact",
    },
  },
  blog: {
    eyebrow: "Insights",
    title: "Ideas from the practice of building software.",
    intro: "We are preparing original notes on product decisions, engineering trade-offs, and the details that make software useful.",
    note: "There are no published articles yet. This space will be updated when original pieces are ready rather than filled with borrowed or placeholder content.",
  },
  about: {
    eyebrow: "About 64Labs",
    title: "A product company built around useful software.",
    intro: "64Labs creates AI-first products and works with teams from early product ideas through production and continued improvement.",
    cards: [
      { title: "Start with the problem", description: "Understand who needs the product, what they are trying to do, and what success should mean.", label: "01" },
      { title: "Build with intent", description: "Keep scope focused, make trade-offs visible, and prioritize maintainable engineering.", label: "02" },
      { title: "Keep learning", description: "Treat launch as a beginning and use real product learning to guide the next step.", label: "03" },
    ],
    note: "This page describes the company’s current product focus. Team biographies, company history, client references, and certifications will be added only when verified information is available.",
  },
  careers: {
    eyebrow: "Careers",
    title: "Do thoughtful work with people who care about the details.",
    intro: "We value curiosity, clear communication, and good engineering judgment. Role details will be posted here when openings are available.",
    note: "There are no public job listings on this site right now. Please check back for future openings.",
    callout: {
      title: "Interested in future roles?",
      description: "Use the contact page to tell us what kind of work you are interested in.",
      href: "/contact",
      action: "Contact 64Labs",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Tell us what you are building.",
    intro: "Share a little about the product, the challenge, and what you hope to make possible.",
  },
  "team-extension": {
    eyebrow: "Team collaboration",
    title: "Add product engineering capacity with shared context.",
    intro: "Work alongside 64Labs on a defined product or engineering priority. Scope, team fit, and availability are discussed before any commitment.",
    cards: [
      { title: "Web product engineering", description: "Contribute to customer-facing applications and the workflows behind them.", label: "Focus area" },
      { title: "Mobile product engineering", description: "Support mobile experiences from early product flows through iteration.", label: "Focus area" },
      { title: "Platform and delivery", description: "Work on application foundations, integrations, and delivery workflows.", label: "Focus area" },
    ],
    note: "These are possible areas of collaboration, not a live roster of available developers or a guarantee of staffing.",
    callout: {
      title: "Discuss a team need",
      description: "Share the work, timing, and skills you are looking for so we can assess fit.",
      href: "/contact",
    },
  },
  technologies: {
    eyebrow: "Technologies",
    title: "Choose tools to fit the product, not the other way around.",
    intro: "Good technology decisions account for the users, the team maintaining the system, the delivery constraints, and the product’s next stage.",
    cards: technologyAreas.map((area) => ({ ...area, label: "Technology area" })),
    note: "This is a set of technology areas, not a promise of specific vendor certifications or a complete list of frameworks used by 64Labs.",
  },
  testimonials: {
    eyebrow: "Client feedback",
    title: "Real feedback deserves real attribution.",
    intro: "We will publish client feedback only when the words are genuine, the source is verified, and permission to share has been granted.",
    note: "There are no approved testimonials available for publication yet. No reviews or endorsements have been invented for this site.",
  },
  privacy: {
    eyebrow: "Privacy",
    title: "Privacy information is being prepared.",
    intro: "A complete privacy notice needs to reflect the actual tools, contact channels, and data practices used by 64Labs.",
    note: "This page is not a substitute for a reviewed privacy policy. The contact form opens the visitor's email application and does not send or store messages on this site.",
  },
  terms: {
    eyebrow: "Terms",
    title: "Website terms are being prepared.",
    intro: "The terms for this website need to be reviewed against the services and legal details of 64Labs.",
    note: "No legal terms are being asserted by this placeholder page. Add reviewed terms before publishing the site for business use.",
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];

  if (!page) return { title: "Page not found | 64Labs" };
  return { title: `${page.eyebrow} | 64Labs`, description: page.intro };
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();

  if (slug === "contact") {
    return (
      <SiteFrame>
        <section className="w-full px-4 py-20 md:py-28">
          <div className="mx-auto grid max-w-[1200px] gap-12 md:grid-cols-2">
            <div>
              <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-amber)]">
                Contact
              </p>
              <h1 className="font-sans text-4xl font-black tracking-tight text-[var(--color-ink)] md:text-6xl">
                Tell us what you&apos;re building.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-ink)]/80">
                Share a little about the product, the challenge, and what you hope to make possible.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </SiteFrame>
    );
  }

  return <MarketingPage {...page} />;
}
