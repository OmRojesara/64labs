export type Service = {
  slug: string;
  title: string;
  summary: string;
  details: string;
  outcomes: string[];
};

export const contactEmail = "rojesaraom1@gmail.com";

export type ServiceGroup = {
  slug: string;
  title: string;
  headline: string;
  summary: string;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    slug: "build",
    title: "Create",
    headline: "Make an idea tangible.",
    summary: "Turn a clear opportunity into software people can use and teams can grow.",
    services: [
      {
        slug: "product-discovery",
        title: "Product discovery",
        summary: "Shape an early idea into a practical product direction.",
        details: "We help clarify the users, problem, essential workflows, and first release before a team commits to a large build.",
        outcomes: ["Product goals and user needs", "A scoped first release", "A roadmap for learning and delivery"],
      },
      {
        slug: "custom-software",
        title: "Custom software",
        summary: "Build applications around the way your business actually works.",
        details: "When off-the-shelf tools do not fit, we design and engineer software around your workflows, users, and operational needs.",
        outcomes: ["Purpose-built workflows", "A maintainable application foundation", "Room to evolve as requirements change"],
      },
      {
        slug: "web-applications",
        title: "Web applications",
        summary: "Create responsive web experiences for customers and internal teams.",
        details: "From product interfaces to internal tools, we connect thoughtful interaction design with dependable application engineering.",
        outcomes: ["Responsive user experiences", "Clear, accessible interfaces", "Connected application workflows"],
      },
      {
        slug: "mobile-products",
        title: "Mobile products",
        summary: "Bring product experiences to the devices people use every day.",
        details: "We plan and build mobile experiences with the core user journey, device constraints, and ongoing product development in mind.",
        outcomes: ["Mobile-first product flows", "Consistent experiences across devices", "A foundation for ongoing releases"],
      },
      {
        slug: "saas-products",
        title: "SaaS products",
        summary: "Develop subscription software from first release through continued iteration.",
        details: "We help shape the product, build its core workflows, and establish an architecture that can support future improvements.",
        outcomes: ["A focused first product release", "Core account and workflow experiences", "An iterative delivery roadmap"],
      },
      {
        slug: "commerce-platforms",
        title: "Commerce platforms",
        summary: "Design digital storefronts and connected shopping workflows.",
        details: "We build commerce experiences around catalogues, customer journeys, and the systems that support day-to-day operations.",
        outcomes: ["A smoother shopping journey", "Connected commerce workflows", "A flexible storefront foundation"],
      },
      {
        slug: "ai-enabled-products",
        title: "AI-enabled products",
        summary: "Use AI where it solves a real user or business problem.",
        details: "We assess where AI can improve a product, then design human-reviewed experiences with clear limits and useful fallback paths.",
        outcomes: ["Use cases tied to actual needs", "Human oversight in important flows", "A measured path from prototype to product"],
      },
      {
        slug: "cms-development",
        title: "Content management systems",
        summary: "Create publishing workflows that teams can manage and extend.",
        details: "We shape content structures, editorial roles, and delivery experiences, then connect a CMS to the channels that need its content.",
        outcomes: ["Content models that reflect real publishing needs", "Clear editorial workflows", "A maintainable content delivery setup"],
      },
      {
        slug: "no-code-low-code",
        title: "Low-code and no-code solutions",
        summary: "Use visual development tools when they are the right fit for the job.",
        details: "We assess where low-code or no-code tools can reduce effort, and where custom engineering is needed for control or long-term flexibility.",
        outcomes: ["A fit assessment before tool selection", "Connected workflows with clear ownership", "A path to custom development if needs change"],
      },
    ],
  },
  {
    slug: "grow",
    title: "Improve",
    headline: "Help a product get better with use.",
    summary: "Improve a product after launch with focused engineering and steady iteration.",
    services: [
      {
        slug: "product-optimization",
        title: "Product optimization",
        summary: "Find friction in important journeys and make targeted improvements.",
        details: "We review product flows and technical constraints to prioritize changes that make the experience clearer and easier to use.",
        outcomes: ["A prioritized improvement backlog", "Simpler customer journeys", "Incremental releases that can be evaluated"],
      },
      {
        slug: "cloud-devops",
        title: "Cloud and DevOps",
        summary: "Improve the foundations used to deliver and operate software.",
        details: "We help teams make deployment and infrastructure workflows more understandable, repeatable, and suitable for their product.",
        outcomes: ["Clearer delivery workflows", "More consistent environments", "Operational practices matched to the product"],
      },
      {
        slug: "maintenance-support",
        title: "Application maintenance",
        summary: "Keep software useful as dependencies, teams, and needs change.",
        details: "Ongoing maintenance can include bug fixes, dependency updates, technical improvements, and planned feature work.",
        outcomes: ["A visible maintenance backlog", "Planned technical upkeep", "Continuity for product development"],
      },
      {
        slug: "accessibility-ux",
        title: "UX and accessibility",
        summary: "Make product experiences clearer and more inclusive.",
        details: "We identify interface friction and accessibility gaps, then work through improvements that fit the product and its users.",
        outcomes: ["More understandable interactions", "Accessibility improvements", "Design choices grounded in user needs"],
      },
      {
        slug: "data-insights",
        title: "Data and product insights",
        summary: "Make useful product and operational information easier to act on.",
        details: "We help teams define the questions they need to answer and design data flows or interfaces to support those decisions.",
        outcomes: ["Clearer information requirements", "Useful reporting experiences", "Data-informed product decisions"],
      },
    ],
  },
  {
    slug: "reach",
    title: "Reach",
    headline: "Connect useful experiences with the right audience.",
    summary: "Bring product, storefront, and campaign journeys together with measurement that supports better decisions.",
    services: [
      {
        slug: "performance-marketing",
        title: "Performance marketing",
        summary: "Plan measurable digital campaigns around clear business goals.",
        details: "We help align campaign journeys, landing experiences, and measurement so teams can learn what is working and adjust their approach.",
        outcomes: ["Campaign goals and measurement needs", "Relevant landing-page experiences", "A cycle for reviewing and improving activity"],
      },
      {
        slug: "commerce-growth",
        title: "Commerce growth",
        summary: "Improve the digital shopping journey from discovery through repeat use.",
        details: "We review storefront journeys and supporting workflows to identify practical opportunities across discovery, checkout, and post-purchase use.",
        outcomes: ["A clearer view of shopping friction", "Prioritized storefront improvements", "A measurement plan for future iterations"],
      },
      {
        slug: "b2b-lead-generation",
        title: "B2B lead generation",
        summary: "Make it easier for the right business audiences to start a conversation.",
        details: "We connect audience needs, useful content, landing experiences, and follow-up workflows to create a more coherent enquiry journey.",
        outcomes: ["A defined audience and enquiry path", "Useful conversion-focused pages", "Connected follow-up and measurement workflows"],
      },
    ],
  },
  {
    slug: "transform",
    title: "Modernize",
    headline: "Evolve software without losing what works.",
    summary: "Evolve existing systems without losing sight of the people and operations that depend on them.",
    services: [
      {
        slug: "legacy-modernization",
        title: "Legacy modernization",
        summary: "Improve older software in manageable, well-understood steps.",
        details: "We map existing behaviour, identify risk, and plan incremental changes that avoid unnecessary disruption to day-to-day work.",
        outcomes: ["A clearer picture of system constraints", "A staged modernization plan", "Incremental improvements with lower change risk"],
      },
      {
        slug: "system-integrations",
        title: "System integrations",
        summary: "Connect software and services around important business workflows.",
        details: "We help define how systems should exchange information and build integrations with attention to ownership and failure handling.",
        outcomes: ["Defined data ownership", "More connected workflows", "Documented integration behaviour"],
      },
      {
        slug: "cloud-modernization",
        title: "Cloud modernization",
        summary: "Assess and improve the infrastructure behind an existing product.",
        details: "We work with teams to understand current infrastructure, identify practical improvements, and plan changes in stages.",
        outcomes: ["A view of current infrastructure", "Prioritized modernization options", "A staged implementation approach"],
      },
    ],
  },
  {
    slug: "advise",
    title: "Guide",
    headline: "Make the next decision with context.",
    summary: "Make the important product and technical decisions before they become expensive to change.",
    services: [
      {
        slug: "technical-consulting",
        title: "Technical consulting",
        summary: "Get an independent perspective on architecture and engineering choices.",
        details: "We help teams assess technical options, surface trade-offs, and choose a path that fits their constraints and objectives.",
        outcomes: ["Documented technical options", "Risks and trade-offs made visible", "A practical next-step plan"],
      },
      {
        slug: "product-consulting",
        title: "Product consulting",
        summary: "Connect product priorities to user needs and delivery plans.",
        details: "We support product teams with discovery, prioritization, and delivery planning so the next step is clear and achievable.",
        outcomes: ["Clearer product priorities", "A roadmap grounded in user needs", "Shared alignment on the next release"],
      },
      {
        slug: "design-consulting",
        title: "Design consulting",
        summary: "Bring structure and consistency to product experiences.",
        details: "We review product journeys and interface patterns, then help teams turn the findings into practical design improvements.",
        outcomes: ["A clearer experience direction", "Reusable interface patterns", "Design recommendations linked to product goals"],
      },
      {
        slug: "it-strategy-process-optimization",
        title: "IT strategy and process optimization",
        summary: "Align technology decisions and everyday workflows with business priorities.",
        details: "We map current processes, surface recurring friction, and help teams sequence technology improvements around their operating needs.",
        outcomes: ["A shared view of current constraints", "Prioritized process and technology changes", "A practical sequence for implementation"],
      },
    ],
  },
];

export const allServices = serviceGroups.flatMap((group) =>
  group.services.map((service) => ({ ...service, group: group.title })),
);

export const solutions = [
  {
    title: "From idea to first release",
    description: "Clarify the opportunity, focus the first build, and give the team a path to learn from real use.",
  },
  {
    title: "A product ready for its next stage",
    description: "Improve the workflows, foundations, and delivery habits that support the next phase of growth.",
  },
  {
    title: "A clearer path through technical change",
    description: "Break a large modernization or integration challenge into smaller decisions and safer steps.",
  },
  {
    title: "Extra product engineering capacity",
    description: "Work alongside your team on a defined product or engineering priority, with shared context and ownership.",
  },
];

export const industries = [
  {
    title: "Software and SaaS",
    description: "Product workflows, subscription experiences, and the foundations behind evolving software products.",
  },
  {
    title: "Commerce",
    description: "Digital storefronts and connected customer journeys for online businesses.",
  },
  {
    title: "Financial services",
    description: "Careful product experiences for information-rich workflows and sensitive user journeys.",
  },
  {
    title: "Health and wellness",
    description: "Accessible digital experiences that help people navigate services and information.",
  },
  {
    title: "Logistics and mobility",
    description: "Operational tools and customer-facing workflows for movement, delivery, and coordination.",
  },
  {
    title: "Education and learning",
    description: "Digital platforms that help people find, organize, and use learning resources.",
  },
];

export const technologyAreas = [
  {
    title: "Web products",
    description: "Interfaces, web applications, APIs, and the systems that connect them.",
  },
  {
    title: "Mobile experiences",
    description: "Product journeys designed around mobile use and real-world context.",
  },
  {
    title: "Cloud and delivery",
    description: "Infrastructure, deployment workflows, and operational foundations.",
  },
  {
    title: "AI and automation",
    description: "Human-centered ways to apply AI and automation to useful product workflows.",
  },
  {
    title: "Data and integrations",
    description: "Connected information flows and interfaces that support better decisions.",
  },
];
