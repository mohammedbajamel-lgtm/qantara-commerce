export interface Dictionary {
  nav: {
    home: string;
    services: string;
    productStudio: string;
    about: string;
    contact: string;
    primaryCta: string;
    switchLangLabel: string;
    switchLangCode: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    pillarsNote: {
      servicesLabel: string;
      servicesText: string;
      saasLabel: string;
      saasText: string;
    };
    preview: {
      badge: string;
      sampleTag: string;
      productTitle: string;
      sku: string;
      platform: string;
      catalogFieldsTitle: string;
      auditFindingsTitle: string;
      recommendationTitle: string;
      verifiedLabel: string;
      missingLabel: string;
      reviewRequired: string;
      fields: { label: string; value: string; status: "verified" | "missing" | "advisory" }[];
      findingHeadline: string;
      findingExplanation: string;
      recommendedAction: string;
      merchantControlNote: string;
    };
  };
  overview: {
    eyebrow: string;
    title: string;
    lead: string;
    pillars: {
      tag: string;
      title: string;
      description: string;
      points: string[];
      cta: string;
      href: string;
    }[];
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    exploreService: string;
  };
  productStudioSection: {
    eyebrow: string;
    statusBadge: string;
    title: string;
    subtitle: string;
    sampleBanner: string;
    primaryCta: string;
    secondaryCta: string;
    demoTabs: {
      id: string;
      sku: string;
      platform: "Shopify" | "Salla";
      name: string;
      category: string;
      price: string;
      completeness: string;
      verifiedFields: { key: string; value: string; source: string }[];
      findings: {
        severity: "high" | "medium" | "verified";
        title: string;
        explanation: string;
        recommendation: string;
        evidence: string;
      }[];
    }[];
    labels: {
      selectSample: string;
      catalogRecord: string;
      verifiedSource: string;
      auditFindings: string;
      explanation: string;
      recommendation: string;
      evidence: string;
      merchantReview: string;
      severityHigh: string;
      severityMedium: string;
      severityVerified: string;
    };
  };
  workflowSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
    controlNote: string;
  };
  platformsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    platforms: {
      name: string;
      badge: string;
      description: string;
      capabilities: string[];
    }[];
  };
  approachSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    principles: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  faqSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    overview: string;
    placeholderBrandNote: string;
    columns: {
      navigation: string;
      services: string;
      product: string;
      legal: string;
    };
    productLinks: {
      overview: string;
      howItWorks: string;
      earlyAccess: string;
    };
    legalLinks: {
      privacy: string;
      terms: string;
    };
    contactNote: string;
    copyrightPrefix: string;
  };
  pages: {
    servicesIndex: {
      eyebrow: string;
      title: string;
      subtitle: string;
      bridgeTitle: string;
      bridgeText: string;
      bridgeCta: string;
    };
    serviceDetail: {
      backToServices: string;
      processTitle: string;
      idealForTitle: string;
      faqTitle: string;
      ctaTitle: string;
      ctaSubtitle: string;
      ctaButton: string;
      otherServicesTitle: string;
    };
    productStudioPage: {
      eyebrow: string;
      statusBadge: string;
      title: string;
      subtitle: string;
      heroPrimaryCta: string;
      heroSecondaryCta: string;
      whatItDoesTitle: string;
      whatItDoesItems: { title: string; description: string }[];
      guardrailsTitle: string;
      guardrailsSubtitle: string;
      guardrails: { title: string; description: string }[];
      waitlistTitle: string;
      waitlistSubtitle: string;
    };
    aboutPage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      missionTitle: string;
      missionBody: string[];
      twoPillarsTitle: string;
      valuesTitle: string;
      values: { title: string; description: string }[];
      ctaTitle: string;
      ctaSubtitle: string;
    };
    contactPage: {
      eyebrow: string;
      title: string;
      subtitle: string;
      serviceInquiryTab: string;
      waitlistTab: string;
      directInfoTitle: string;
      directInfoBody: string;
      unconfiguredNotice: string;
      whatHappensNextTitle: string;
      whatHappensNextSteps: string[];
    };
    privacyPage: {
      eyebrow: string;
      title: string;
      reviewBannerTitle: string;
      reviewBannerBody: string;
      sections: { heading: string; body: string }[];
    };
    termsPage: {
      eyebrow: string;
      title: string;
      reviewBannerTitle: string;
      reviewBannerBody: string;
      sections: { heading: string; body: string }[];
    };
  };
  forms: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    storeUrlLabel: string;
    storeUrlPlaceholder: string;
    platformLabel: string;
    platformOptions: { value: string; label: string }[];
    topicLabel: string;
    topicOptions: { value: string; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    submitContact: string;
    submitWaitlist: string;
    submitting: string;
    validationError: string;
    unconfiguredError: string;
    successContact: string;
    successWaitlist: string;
    privacyNote: string;
  };
}

export const en: Dictionary = {
  nav: {
    home: "Home",
    services: "Services",
    productStudio: "Product Studio",
    about: "About",
    contact: "Contact",
    primaryCta: "Start a Conversation",
    switchLangLabel: "Switch to Arabic",
    switchLangCode: "العربية",
    skipToContent: "Skip to main content",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  hero: {
    eyebrow: "E-Commerce Operations & Catalog Intelligence",
    headline: "Better Commerce. Built with Intelligence.",
    subheadline:
      "We help e-commerce businesses build, manage, and optimize their online stores through expert services and intelligent product experiences.",
    primaryCta: "Explore Our Services",
    secondaryCta: "Discover Product Studio",
    pillarsNote: {
      servicesLabel: "E-Commerce Services",
      servicesText: "Store setup, management, catalog optimization, content & integrations.",
      saasLabel: "Product Studio (In Development)",
      saasText: "Explainable product page audits for Shopify & Salla merchants.",
    },
    preview: {
      badge: "Product Studio Preview",
      sampleTag: "Illustrative Sample Data",
      productTitle: "Linen Everyday Overshirt — Sand",
      sku: "SKU-LN-042",
      platform: "Shopify Catalog",
      catalogFieldsTitle: "Verified Catalog Attributes",
      auditFindingsTitle: "Explainable Audit Finding",
      recommendationTitle: "Recommended Improvement",
      verifiedLabel: "Verified",
      missingLabel: "Missing",
      reviewRequired: "Merchant Review",
      fields: [
        { label: "Material", value: "100% European Flax Linen (185 GSM)", status: "verified" },
        { label: "Variants", value: "S, M, L, XL — In Stock", status: "verified" },
        { label: "Care Guide", value: "Present in metafields, omitted in PDP body", status: "advisory" },
        { label: "Fit Dimensions", value: "No measurement table attached", status: "missing" },
      ],
      findingHeadline: "Verified care details exist in catalog data but are hidden from the product page.",
      findingExplanation:
        "Catalog metafield `fabric_care` contains verified washing instructions, yet shoppers cannot see them on the listing.",
      recommendedAction:
        "Surface the verified care details under a structured Materials & Care section and request fit dimensions from inventory records.",
      merchantControlNote: "No changes are published without merchant review.",
    },
  },
  overview: {
    eyebrow: "Two Pillars, One Standard",
    title: "Practical e-commerce execution paired with data-grounded product software.",
    lead: "We help e-commerce businesses set up and manage online stores, improve product listings, create content, and integrate the tools they use to run their operations. Alongside our services, we are developing Product Studio for Shopify and Salla merchants.",
    pillars: [
      {
        tag: "Pillar 01 · Services",
        title: "Hands-On E-Commerce Services",
        description:
          "From launching a well-structured storefront to keeping catalogs accurate, content clear, and operational tools connected.",
        points: [
          "Store setup and disciplined ongoing store management",
          "Product listing optimization and bilingual commerce content",
          "Business tool integrations and structured operational support",
        ],
        cta: "View All Services",
        href: "/services",
      },
      {
        tag: "Pillar 02 · SaaS In Development",
        title: "Product Studio",
        description:
          "Software designed for Shopify and Salla merchants to audit product pages, understand exactly why an issue matters, and review improvements grounded in verified catalog data.",
        points: [
          "Catalog data verification before recommendations are generated",
          "Clear, explainable findings without black-box guesswork",
          "Merchant-controlled review before any storefront update",
        ],
        cta: "Explore Product Studio",
        href: "/product-studio",
      },
    ],
  },
  servicesSection: {
    eyebrow: "E-Commerce Services",
    title: "Structured support across your entire storefront lifecycle.",
    subtitle:
      "Every engagement is built around clarity, operational reliability, and maintainable workflows—whether you are launching your first store or refining an established catalog.",
    viewAll: "Explore All Services",
    exploreService: "Learn more",
  },
  productStudioSection: {
    eyebrow: "SaaS Product · Under Active Development",
    statusBadge: "In Development · Early Access",
    title: "Meet Product Studio.",
    subtitle:
      "Understand your product pages. Know what needs improvement. Make decisions backed by verified catalog data.",
    sampleBanner:
      "Illustrative interface using sample catalog records to demonstrate the intended workflow. Product Studio is currently under development.",
    primaryCta: "Join Early Access",
    secondaryCta: "Explore Product Studio",
    labels: {
      selectSample: "Sample Catalog Item",
      catalogRecord: "Verified Catalog Record",
      verifiedSource: "Source",
      auditFindings: "Audit Findings & Recommendations",
      explanation: "Why it matters",
      recommendation: "Suggested improvement",
      evidence: "Catalog evidence",
      merchantReview: "Merchant reviews and approves before any change is applied",
      severityHigh: "Priority Gap",
      severityMedium: "Clarity Opportunity",
      severityVerified: "Verified",
    },
    demoTabs: [
      {
        id: "ceramic-pour-over",
        sku: "SKU-COF-118",
        platform: "Shopify",
        name: "Matte Stoneware Pour-Over Dripper",
        category: "Brewing Equipment",
        price: "Sample SKU · 2 Variants",
        completeness: "3 of 5 key checks passed",
        verifiedFields: [
          { key: "Capacity", value: "1–2 cups (300 ml)", source: "Catalog Metafield" },
          { key: "Filter Compatibility", value: "V60 Size 02 paper filters", source: "Product Spec Sheet" },
          { key: "Material", value: "High-fire matte stoneware", source: "Catalog Attribute" },
          { key: "Dishwasher Safe", value: "Not specified in catalog", source: "Unverified Field" },
        ],
        findings: [
          {
            severity: "high",
            title: "Filter size compatibility is missing from the visible description",
            explanation:
              "Verified catalog specs confirm V60 Size 02 compatibility, but the product page text does not mention filter sizing—forcing shoppers to guess.",
            recommendation:
              "Add a dedicated Compatibility line citing V60 Size 02 paper filters directly beneath the opening summary.",
            evidence: "Verified in Product Spec Sheet → filter_compatibility",
          },
          {
            severity: "medium",
            title: "Care instruction field is unverified",
            explanation:
              "Dishwasher and microwave safety are not present in the imported catalog record, so Product Studio flags the gap rather than fabricating a claim.",
            recommendation:
              "Confirm care instructions with supplier records before adding them to the product page.",
            evidence: "Missing in Catalog Metafields → care_instructions",
          },
          {
            severity: "verified",
            title: "Title clearly states material and product type",
            explanation:
              "The product title includes both material and function cleanly without keyword stuffing.",
            recommendation: "No change required.",
            evidence: "Matched against catalog title & category taxonomy",
          },
        ],
      },
      {
        id: "oud-reed-diffuser",
        sku: "SKU-HOM-204",
        platform: "Salla",
        name: "Cedar & Bergamot Home Reed Diffuser",
        category: "Home Fragrance",
        price: "Sample SKU · 180 ml",
        completeness: "4 of 5 key checks passed",
        verifiedFields: [
          { key: "Volume", value: "180 ml glass vessel", source: "Salla Product Field" },
          { key: "Included Reeds", value: "8 natural rattan reeds", source: "Catalog Attribute" },
          { key: "Fragrance Notes", value: "Top: Bergamot · Base: Atlas Cedar", source: "Verified Brand Sheet" },
          { key: "Refill Availability", value: "Linked SKU-HOM-204-R", source: "Catalog Relation" },
        ],
        findings: [
          {
            severity: "medium",
            title: "Included reed count is buried in unstructured text",
            explanation:
              "Shoppers scanning on mobile miss what is included in the box because the quantity and vessel volume appear in a single dense paragraph.",
            recommendation:
              "Structure Volume (180 ml), Included Reeds (8 rattan reeds), and Fragrance Notes into scannable specification rows.",
            evidence: "Verified in Salla Product Field & Catalog Attribute",
          },
          {
            severity: "verified",
            title: "Arabic & English scent notes align with verified brand records",
            explanation:
              "Both language variants reference the exact verified notes (Bergamot and Atlas Cedar) with consistent volume labeling.",
            recommendation: "Maintain current terminology across future refills.",
            evidence: "Cross-checked with Verified Brand Sheet",
          },
        ],
      },
      {
        id: "leather-card-sleeve",
        sku: "SKU-ACC-089",
        platform: "Shopify",
        name: "Full-Grain Vegetable-Tanned Card Sleeve",
        category: "Everyday Carry",
        price: "Sample SKU · 3 Colors",
        completeness: "3 of 5 key checks passed",
        verifiedFields: [
          { key: "Dimensions", value: "102 × 72 × 6 mm", source: "Catalog Spec" },
          { key: "Card Capacity", value: "Up to 6 standard cards", source: "Catalog Attribute" },
          { key: "Leather Origin", value: "Vegetable-tanned full-grain leather", source: "Supplier Record" },
          { key: "Color Variant Labels", value: "Color 1 / Color 2 / Color 3", source: "Shopify Variants" },
        ],
        findings: [
          {
            severity: "high",
            title: "Variant labels use generic placeholders instead of color names",
            explanation:
              "Variant options appear as 'Color 1, Color 2, Color 3' in the storefront selector even though catalog records define Espresso, Olive, and Slate.",
            recommendation:
              "Replace generic variant option labels with verified color names and align each variant image accordingly.",
            evidence: "Mismatch between Shopify Variants and Catalog Color Map",
          },
          {
            severity: "verified",
            title: "Exact millimeter dimensions are verified and displayed",
            explanation:
              "Pocket fit dimensions (102 × 72 × 6 mm) and card capacity are clearly stated and match catalog records.",
            recommendation: "No change required.",
            evidence: "Verified in Catalog Spec → dimensions_mm",
          },
        ],
      },
    ],
  },
  workflowSection: {
    eyebrow: "Intended Product Workflow",
    title: "How Product Studio is designed to work.",
    subtitle:
      "A transparent, six-step workflow that keeps verified catalog data at the center and leaves every publishing decision in the merchant's hands.",
    steps: [
      {
        number: "01",
        title: "Connect or import catalog data",
        description:
          "Bring in supported product catalog records and structured attributes from Shopify or Salla.",
      },
      {
        number: "02",
        title: "Analyze product page information",
        description:
          "Inspect titles, descriptions, specifications, variant labels, and storefront presentation.",
      },
      {
        number: "03",
        title: "Identify issues using verified data",
        description:
          "Compare what shoppers see against available verified catalog fields to surface real gaps and inconsistencies.",
      },
      {
        number: "04",
        title: "Explain findings clearly",
        description:
          "Present plain-language explanations showing what was found and which catalog record supports it.",
      },
      {
        number: "05",
        title: "Recommend actionable improvements",
        description:
          "Prioritize practical, specific changes—and flag missing data honestly instead of inventing facts.",
      },
      {
        number: "06",
        title: "Merchant review before changes",
        description:
          "Merchants review, edit, and decide what to apply—keeping full control over every product page.",
      },
    ],
    controlNote:
      "Designed for human review: Product Studio does not make autonomous or unapproved changes to your live store.",
  },
  platformsSection: {
    eyebrow: "Intended Platform Support",
    title: "Built around Shopify and Salla merchant workflows.",
    subtitle:
      "Both our e-commerce services and Product Studio are shaped around the real catalog structures, languages, and operational patterns of Shopify and Salla stores.",
    disclaimer:
      "Shopify and Salla are listed as intended supported platforms and trademarks of their respective owners. We do not claim official partnership or endorsement.",
    platforms: [
      {
        name: "Shopify",
        badge: "Intended Support",
        description:
          "Structured around Shopify product models, metafields, variant options, collections, and international storefront workflows.",
        capabilities: [
          "Metafield and variant structure awareness",
          "Collection taxonomy and storefront presentation review",
          "English and bilingual store workflows",
        ],
      },
      {
        name: "Salla",
        badge: "Intended Support",
        description:
          "Designed with regional e-commerce patterns in mind, including native Arabic RTL storefront structures and Salla catalog fields.",
        capabilities: [
          "Arabic-first and bilingual catalog workflows",
          "Product attribute and option consistency checks",
          "Operational alignment for regional merchants",
        ],
      },
    ],
  },
  approachSection: {
    eyebrow: "Our Philosophy",
    title: "Disciplined commerce, not hype.",
    subtitle:
      "Whether we are managing your store or designing software for your catalog, our work follows six clear operating principles.",
    principles: [
      {
        index: "01",
        title: "Data-Informed Decisions",
        description:
          "Recommendations start with real catalog records and storefront facts—never guesswork or fabricated claims.",
      },
      {
        index: "02",
        title: "Explainable Recommendations",
        description:
          "Every audit finding and service recommendation comes with clear reasoning so your team understands the 'why'.",
      },
      {
        index: "03",
        title: "Merchant Control",
        description:
          "You own your brand, catalog, and final approval. Nothing goes live without clear review and sign-off.",
      },
      {
        index: "04",
        title: "Operational Efficiency",
        description:
          "We design clean, repeatable workflows that reduce manual rework across storefront and tool operations.",
      },
      {
        index: "05",
        title: "Responsible Use of Technology",
        description:
          "We use automation and intelligence where it genuinely clarifies work—never to generate unverified product claims.",
      },
      {
        index: "06",
        title: "Practical Improvements",
        description:
          "We focus on concrete storefront clarity, catalog accuracy, and reliable daily operations over cosmetic vanity metrics.",
      },
    ],
  },
  faqSection: {
    eyebrow: "Frequently Asked Questions",
    title: "Straightforward answers.",
    subtitle: "Clear details on our e-commerce services and the development status of Product Studio.",
    items: [
      {
        q: "Is Product Studio available to use right now?",
        a: "Product Studio is currently under active development. You can explore the intended workflow on this site and join the early-access list to be notified as pilot access opens for Shopify and Salla merchants.",
      },
      {
        q: "Can we work with your team on our store today?",
        a: "Yes. Our e-commerce services—store setup, store management, product listing optimization, content creation, business tool integrations, and operational support—are available for engagements today.",
      },
      {
        q: "Which e-commerce platforms do you focus on?",
        a: "Our services and Product Studio are centered on Shopify and Salla merchant workflows, supporting English, Arabic, and bilingual storefronts.",
      },
      {
        q: "Does Product Studio automatically publish edits to our store?",
        a: "No. Product Studio is designed around merchant control: it audits product pages against verified catalog data, explains its findings, and lets merchants review recommendations before making any changes.",
      },
      {
        q: "How do you handle missing product data during an audit or optimization?",
        a: "We flag missing specifications explicitly rather than inventing details. Accuracy and verified catalog data always take priority over filler copy.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Ready When You Are",
    title: "Strengthen your store operations—or follow Product Studio.",
    subtitle:
      "Tell us about your e-commerce store and operational goals, or request early-access updates for Product Studio.",
    primaryCta: "Discuss Your Store",
    secondaryCta: "Join Product Studio Waitlist",
  },
  footer: {
    overview:
      "E-commerce services for online store setup, management, catalog optimization, content, and integrations—plus Product Studio, our upcoming product page auditing software for Shopify and Salla merchants.",
    placeholderBrandNote:
      "Note: Qantara Commerce is a configurable placeholder brand name defined in src/config/brand.ts.",
    columns: {
      navigation: "Company",
      services: "Services",
      product: "Product Studio",
      legal: "Legal",
    },
    productLinks: {
      overview: "Product Overview",
      howItWorks: "How It Works",
      earlyAccess: "Early Access List",
    },
    legalLinks: {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
    contactNote: "Use the contact page to reach our team regarding services or early access.",
    copyrightPrefix: "All rights reserved.",
  },
  pages: {
    servicesIndex: {
      eyebrow: "E-Commerce Services",
      title: "Built to support every layer of your online store.",
      subtitle:
        "From initial storefront architecture to ongoing store management, catalog refinement, bilingual content, and connected business tools.",
      bridgeTitle: "Pairing hands-on services with Product Studio",
      bridgeText:
        "Our day-to-day work optimizing merchant catalogs directly informs how we are designing Product Studio—so the software solves real operational problems rather than theoretical ones.",
      bridgeCta: "Discover Product Studio",
    },
    serviceDetail: {
      backToServices: "All Services",
      processTitle: "How we work",
      idealForTitle: "Well suited for",
      faqTitle: "Common questions",
      ctaTitle: "Interested in this service for your store?",
      ctaSubtitle: "Share your storefront platform and goals, and we will outline a practical scope.",
      ctaButton: "Request Service Information",
      otherServicesTitle: "Explore other services",
    },
    productStudioPage: {
      eyebrow: "SaaS Product · In Development",
      statusBadge: "Under Active Development",
      title: "Explainable product page audits grounded in verified catalog data.",
      subtitle:
        "Product Studio is being built for Shopify and Salla merchants who want clear visibility into what is missing, inconsistent, or unclear on their product pages—without black-box guesswork.",
      heroPrimaryCta: "Join the Early-Access List",
      heroSecondaryCta: "Inspect Illustrative Demo",
      whatItDoesTitle: "Core capabilities in development",
      whatItDoesItems: [
        {
          title: "Product Page Auditing",
          description:
            "Review titles, descriptions, attribute coverage, and structure across product pages systematically.",
        },
        {
          title: "Catalog Data Verification",
          description:
            "Cross-check storefront presentation against verified catalog fields and metafields before flagging gaps.",
        },
        {
          title: "Explainable Findings",
          description:
            "Every finding explains what was detected, why it matters to shoppers, and which catalog field backs it up.",
        },
        {
          title: "Prioritized Recommendations",
          description:
            "Surface concrete next steps ordered by clarity impact, while separating verified improvements from missing inputs.",
        },
      ],
      guardrailsTitle: "Built with clear merchant guardrails",
      guardrailsSubtitle:
        "We believe commerce software should earn trust through transparency and restraint.",
      guardrails: [
        {
          title: "No fabricated product facts",
          description:
            "When an attribute is absent from your catalog, Product Studio flags it as unverified rather than guessing.",
        },
        {
          title: "No unapproved live changes",
          description:
            "Merchants always review findings and decide what changes to make on their storefront.",
        },
        {
          title: "Honest development status",
          description:
            "Product Studio is currently in development. Early-access subscribers receive transparent progress updates as features mature.",
        },
      ],
      waitlistTitle: "Request Product Studio early access",
      waitlistSubtitle:
        "Leave your details and storefront platform (Shopify or Salla) to be notified as early access opens.",
    },
    aboutPage: {
      eyebrow: "About",
      title: "Combining hands-on e-commerce craft with intelligent product software.",
      subtitle:
        "We work closely with e-commerce businesses to build dependable storefronts and clean catalog operations—while building Product Studio to make product page quality easier to sustain at scale.",
      missionTitle: "Why we operate across both services and software",
      missionBody: [
        "Running a strong online store requires hundreds of small operational details to stay aligned: clean store architecture, accurate product specifications, clear bilingual copy, and connected business tools.",
        "Through our e-commerce services, we work directly with merchants to set up stores, manage ongoing updates, optimize product listings, create storefront content, integrate tools, and support daily operations.",
        "That hands-on experience showed us a recurring challenge: merchants often struggle to see which product pages are incomplete or inconsistent with their own catalog records. Product Studio is our answer—currently under development for Shopify and Salla merchants.",
      ],
      twoPillarsTitle: "Our two pillars",
      valuesTitle: "How we think about our work",
      values: [
        {
          title: "Clarity over noise",
          description:
            "Shoppers buy when product information is clear, accurate, and easy to verify. We strip away clutter and guesswork.",
        },
        {
          title: "Verified data first",
          description:
            "Good commerce content and software recommendations must stay grounded in real catalog data.",
        },
        {
          title: "Respect for merchant ownership",
          description:
            "Your store, data, and workflows remain transparent and documented so your team always stays in control.",
        },
        {
          title: "Bilingual craftsmanship",
          description:
            "We treat English and Arabic storefront experiences as equally important first-class products.",
        },
      ],
      ctaTitle: "Let's discuss your e-commerce priorities.",
      ctaSubtitle: "Whether you need storefront support today or want to follow Product Studio, we would be glad to hear from you.",
    },
    contactPage: {
      eyebrow: "Contact",
      title: "Start a practical conversation.",
      subtitle:
        "Reach out to discuss e-commerce services for your store, or join the Product Studio early-access list.",
      serviceInquiryTab: "E-Commerce Services",
      waitlistTab: "Product Studio Early Access",
      directInfoTitle: "Before you send a message",
      directInfoBody:
        "Share your store platform (Shopify, Salla, or another platform), what stage your store is in, and the operational areas you want to improve.",
      unconfiguredNotice:
        "Configuration notice: No form delivery webhook or email provider is configured in this environment yet. Submissions are validated on the server and will report the missing backend configuration honestly rather than simulating a sent email.",
      whatHappensNextTitle: "What to include for a faster reply",
      whatHappensNextSteps: [
        "Your current platform (e.g., Shopify, Salla, or planning a new launch).",
        "The primary service area or Product Studio workflow you are interested in.",
        "Any bilingual (English / Arabic) or catalog size context.",
      ],
    },
    privacyPage: {
      eyebrow: "Legal",
      title: "Privacy Policy",
      reviewBannerTitle: "Business-Owner & Legal Review Required",
      reviewBannerBody:
        "This document is a transparent draft template. No legal entity name, registered address, data protection officer contact, or jurisdiction has been fabricated. Complete and have qualified legal counsel review this policy before public deployment.",
      sections: [
        {
          heading: "1. Scope & Controller Identity",
          body: "[Business-owner review required: Insert your legal business name, registration details, jurisdiction, and official privacy contact email before publishing.] This Privacy Policy describes how information submitted through this website is handled.",
        },
        {
          heading: "2. Information You Voluntarily Provide",
          body: "When you submit a service inquiry or join the Product Studio early-access list, you may provide your name, email address, storefront platform, optional store URL, and message details. We collect only the fields presented in our forms.",
        },
        {
          heading: "3. How Submitted Information Is Used",
          body: "Submitted details are intended solely to respond to service inquiries, coordinate requested discussions, or share Product Studio development and early-access updates when explicitly requested.",
        },
        {
          heading: "4. Third-Party Processors & Hosting",
          body: "[Business-owner review required: List your actual hosting provider, email delivery processor, and analytics tools—if any—prior to launch.]",
        },
        {
          heading: "5. Data Retention & Your Rights",
          body: "[Business-owner review required: Define retention durations and applicable regional privacy rights such as access, correction, and deletion procedures under your operating jurisdiction.]",
        },
      ],
    },
    termsPage: {
      eyebrow: "Legal",
      title: "Terms of Service",
      reviewBannerTitle: "Business-Owner & Legal Review Required",
      reviewBannerBody:
        "This document is a structured placeholder template. Do not deploy publicly without inserting your legal entity details, governing law, and counsel-approved service terms.",
      sections: [
        {
          heading: "1. Website Purpose",
          body: "This website provides general information about our e-commerce services and the upcoming Product Studio software. Content on this website is informational and does not constitute a binding service agreement.",
        },
        {
          heading: "2. E-Commerce Services",
          body: "Actual e-commerce service engagements—including scope, timelines, deliverables, fees, and approval workflows—are governed by separate written agreements executed between the client and [Insert Legal Business Name].",
        },
        {
          heading: "3. Product Studio Development Status",
          body: "Product Studio is currently under development. Interface previews and sample catalog records shown on this website are illustrative demonstrations of intended functionality and do not represent a final commercial release or service-level guarantee.",
        },
        {
          heading: "4. Third-Party Platforms & Trademarks",
          body: "References to Shopify, Salla, or other e-commerce platforms indicate intended workflow compatibility only. All third-party trademarks remain the property of their respective owners.",
        },
        {
          heading: "5. Governing Law & Contact",
          body: "[Business-owner review required: Specify your governing jurisdiction, dispute resolution clause, and official legal notice contact information before public launch.]",
        },
      ],
    },
  },
  forms: {
    nameLabel: "Full name",
    namePlaceholder: "Your name",
    emailLabel: "Work email",
    emailPlaceholder: "you@company.com",
    storeUrlLabel: "Store URL (optional)",
    storeUrlPlaceholder: "https://yourstore.com",
    platformLabel: "Store platform",
    platformOptions: [
      { value: "shopify", label: "Shopify" },
      { value: "salla", label: "Salla" },
      { value: "new-store", label: "Planning a new store" },
      { value: "other", label: "Other platform" },
    ],
    topicLabel: "Primary interest",
    topicOptions: [
      { value: "store-setup", label: "Online Store Setup" },
      { value: "store-management", label: "Store Management" },
      { value: "product-optimization", label: "Product Listing Optimization" },
      { value: "content-creation", label: "E-Commerce Content Creation" },
      { value: "integrations", label: "Business Tool Integration" },
      { value: "operations", label: "E-Commerce Operational Support" },
      { value: "multiple", label: "Multiple services / General inquiry" },
    ],
    messageLabel: "How can we help?",
    messagePlaceholder: "Briefly describe your store, catalog, or operational goals...",
    submitContact: "Send Service Inquiry",
    submitWaitlist: "Request Early Access",
    submitting: "Validating & sending...",
    validationError: "Please complete all required fields with a valid email address.",
    unconfiguredError:
      "Your details passed validation, but form delivery is not yet connected to a live email/webhook backend in this environment. Configure CONTACT_FORM_WEBHOOK_URL or WAITLIST_WEBHOOK_URL in .env.local to enable live submissions.",
    successContact: "Thank you. Your inquiry has been received.",
    successWaitlist: "You're on the Product Studio early-access list.",
    privacyNote: "We use your details only to respond to your request.",
  },
};
