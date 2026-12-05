import type { Locale } from "@/i18n/config";

export type ServiceSlug =
  | "store-setup"
  | "store-management"
  | "product-optimization"
  | "content-creation"
  | "integrations"
  | "operations";

export interface ServiceDetailContent {
  slug: ServiceSlug;
  index: string;
  category: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  heroVisualLabel: string;
  heroMetrics: { label: string; value: string }[];
  deliverablesTitle: string;
  deliverables: { title: string; description: string }[];
  processSteps: { step: string; title: string; detail: string }[];
  idealFor: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICE_SLUGS: ServiceSlug[] = [
  "store-setup",
  "store-management",
  "product-optimization",
  "content-creation",
  "integrations",
  "operations",
];

export const SERVICES_DATA: Record<Locale, Record<ServiceSlug, ServiceDetailContent>> = {
  en: {
    "store-setup": {
      slug: "store-setup",
      index: "01",
      category: "Storefront Foundation",
      title: "Online Store Setup",
      shortTitle: "Store Setup",
      tagline: "Launch a clean, well-structured online store built for day-to-day commerce.",
      summary:
        "We configure storefronts, navigation, collections, checkout settings, shipping rules, and essential policies so your business launches on a reliable operational foundation.",
      heroVisualLabel: "Storefront Launch Architecture",
      heroMetrics: [
        { label: "Scope", value: "Architecture & Launch" },
        { label: "Platforms", value: "Shopify & Salla" },
        { label: "Handover", value: "Documented & Ready" },
      ],
      deliverablesTitle: "What we configure and deliver",
      deliverables: [
        {
          title: "Storefront Theme & Layout Configuration",
          description:
            "Responsive storefront styling aligned with your brand identity, readable typography, and clear mobile navigation.",
        },
        {
          title: "Catalog Taxonomy & Collections",
          description:
            "Logical category hierarchies, collection rules, and filter attributes that help shoppers browse without friction.",
        },
        {
          title: "Checkout, Shipping & Tax Rules",
          description:
            "Properly structured shipping zones, delivery methods, payment gateway configuration, and regional settings.",
        },
        {
          title: "Pre-Launch Operational QA",
          description:
            "End-to-end walkthrough of browsing, cart behavior, mobile responsiveness, and transactional notifications before go-live.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Requirements & Catalog Discovery",
          detail: "Review your product catalog, target regions, language requirements, and fulfillment workflows.",
        },
        {
          step: "02",
          title: "Storefront & Settings Build",
          detail: "Configure theme sections, collections, shipping zones, payment methods, and core store pages.",
        },
        {
          step: "03",
          title: "Quality Assurance & Handover",
          detail: "Test desktop and mobile journeys, verify settings, and provide clear handover guidance for your team.",
        },
      ],
      idealFor: [
        "New e-commerce brands preparing for their initial storefront launch.",
        "Retail businesses expanding from physical locations or social channels to a dedicated online store.",
        "Merchants migrating an existing catalog onto a cleaner storefront structure.",
      ],
      faqs: [
        {
          q: "Which e-commerce platforms do you set up stores on?",
          a: "We focus primarily on Shopify and Salla workflows, adapting configuration details to the platform that best fits your market and operational needs.",
        },
        {
          q: "Do you handle both English and Arabic storefronts?",
          a: "Yes. We structure bilingual navigation, RTL-friendly layouts, and localized store pages so both English and Arabic shoppers have a cohesive experience.",
        },
      ],
    },
    "store-management": {
      slug: "store-management",
      index: "02",
      category: "Ongoing Operations",
      title: "Store Management",
      shortTitle: "Store Management",
      tagline: "Consistent, disciplined execution for your active online store.",
      summary:
        "Keep merchandising, seasonal updates, catalog maintenance, and storefront health running smoothly without pulling your leadership team into daily admin work.",
      heroVisualLabel: "Operational Cadence Board",
      heroMetrics: [
        { label: "Cadence", value: "Weekly & Seasonal" },
        { label: "Focus", value: "Catalog & Storefront Health" },
        { label: "Reporting", value: "Clear Activity Logs" },
      ],
      deliverablesTitle: "Ongoing store management coverage",
      deliverables: [
        {
          title: "Merchandising & Collection Updates",
          description:
            "Keep featured collections, seasonal campaigns, banners, and homepage modules current and accurately linked.",
        },
        {
          title: "Catalog & Inventory Hygiene",
          description:
            "Add new SKUs, retire discontinued items cleanly, update pricing rules, and prevent broken product paths.",
        },
        {
          title: "Storefront Health Checks",
          description:
            "Routine checks for broken links, outdated promotional sections, mobile layout issues, and checkout continuity.",
        },
        {
          title: "Structured Change Tracking",
          description:
            "Transparent summaries of updates completed, pending catalog inputs, and recommended next actions.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Baseline Store Audit",
          detail: "Document your current storefront setup, active apps, catalog conventions, and recurring tasks.",
        },
        {
          step: "02",
          title: "Operating Rhythm Setup",
          detail: "Establish a predictable schedule for catalog updates, campaign changes, and quality checks.",
        },
        {
          step: "03",
          title: "Continuous Execution & Review",
          detail: "Carry out updates cleanly and review operational priorities with your team on a regular cadence.",
        },
      ],
      idealFor: [
        "Growing stores with frequent SKU additions or seasonal merchandising changes.",
        "Founders who want reliable day-to-day storefront execution without hiring a full internal operations team.",
        "Teams that need consistent quality standards across every store update.",
      ],
      faqs: [
        {
          q: "Do you make changes without our approval?",
          a: "No. We work within agreed guidelines and approval checkpoints so you always retain full visibility and control over your storefront.",
        },
        {
          q: "Can store management include product listing updates?",
          a: "Yes. Routine SKU updates and merchandising adjustments are a core part of ongoing store management, and can be paired with deeper listing optimization.",
        },
      ],
    },
    "product-optimization": {
      slug: "product-optimization",
      index: "03",
      category: "Catalog Quality",
      title: "Product Listing Optimization",
      shortTitle: "Product Optimization",
      tagline: "Clear, complete, and consistent product pages grounded in accurate catalog data.",
      summary:
        "We audit and refine product titles, attributes, descriptions, variant structures, and page hierarchy so shoppers can evaluate products with confidence.",
      heroVisualLabel: "Catalog Attribute Verification",
      heroMetrics: [
        { label: "Method", value: "Data-Grounded Audits" },
        { label: "Scope", value: "Titles, Specs & Structure" },
        { label: "Standard", value: "Consistent Across SKUs" },
      ],
      deliverablesTitle: "How we strengthen your product pages",
      deliverables: [
        {
          title: "Catalog Completeness Audit",
          description:
            "Identify missing specifications, inconsistent naming patterns, incomplete variant labels, and gaps in product details.",
        },
        {
          title: "Title & Information Hierarchy",
          description:
            "Structure titles, highlights, and technical details so buyers immediately understand what the product is and how it fits their needs.",
        },
        {
          title: "Attribute & Variant Standardization",
          description:
            "Normalize sizing, materials, colors, and SKU attributes to improve filtering, searchability, and catalog maintainability.",
        },
        {
          title: "Search-Friendly Metadata",
          description:
            "Write accurate page titles, meta descriptions, and descriptive image alt text based strictly on real product attributes.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Catalog Inspection",
          detail: "Review existing product pages and catalog fields to map inconsistencies and missing buyer information.",
        },
        {
          step: "02",
          title: "Standard & Template Definition",
          detail: "Create category-specific listing standards so every SKU follows a coherent structure.",
        },
        {
          step: "03",
          title: "Refinement & Review",
          detail: "Apply approved improvements across priority collections and verify accuracy against your catalog records.",
        },
      ],
      idealFor: [
        "Merchants with large or supplier-imported catalogs containing inconsistent or sparse product copy.",
        "Stores where shoppers repeatedly ask basic pre-purchase questions that belong on the product page.",
        "Teams preparing to scale their catalog across multiple categories or languages.",
      ],
      faqs: [
        {
          q: "How does this relate to Product Studio?",
          a: "Our hands-on Product Listing Optimization service uses structured audit principles today, while Product Studio is the dedicated software we are developing to help Shopify and Salla merchants run explainable catalog audits at scale.",
        },
        {
          q: "Do you invent product specifications when data is missing?",
          a: "Never. When attributes are missing, we flag them clearly for confirmation against supplier or internal records.",
        },
      ],
    },
    "content-creation": {
      slug: "content-creation",
      index: "04",
      category: "Commerce Editorial",
      title: "E-Commerce Content Creation",
      shortTitle: "Content Creation",
      tagline: "Purposeful storefront copy and product content written for real shoppers.",
      summary:
        "We craft clear product descriptions, collection introductions, buying guides, and brand pages in natural English and Arabic—without generic filler.",
      heroVisualLabel: "Bilingual Editorial System",
      heroMetrics: [
        { label: "Languages", value: "English & Arabic" },
        { label: "Tone", value: "Clear & Brand-Aligned" },
        { label: "Format", value: "Product & Storefront Copy" },
      ],
      deliverablesTitle: "Content built for commerce clarity",
      deliverables: [
        {
          title: "Product Descriptions & Feature Copy",
          description:
            "Scannable, accurate product copy that highlights practical details, materials, usage context, and care instructions.",
        },
        {
          title: "Collection & Landing Page Copy",
          description:
            "Concise framing for category pages, seasonal launches, and core brand pages that guides shoppers naturally.",
        },
        {
          title: "Bilingual Adaptation (EN / AR)",
          description:
            "Culturally natural English and Arabic copywriting—written to read fluently rather than translated word-for-word.",
        },
        {
          title: "Buying Guides & FAQ Content",
          description:
            "Helpful pre-purchase guidance that reduces hesitation and supports informed customer decisions.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Brand Voice & Catalog Review",
          detail: "Align on tone, terminology, product facts, and customer questions before drafting begins.",
        },
        {
          step: "02",
          title: "Drafting & Bilingual Adaptation",
          detail: "Produce structured copy tailored for web readability in English, Arabic, or both.",
        },
        {
          step: "03",
          title: "Review & Storefront Publishing",
          detail: "Refine based on your feedback and format cleanly for your storefront templates.",
        },
      ],
      idealFor: [
        "Brands replacing manufacturer-supplied text with clear, original product storytelling.",
        "Bilingual stores seeking equally polished English and Arabic copy.",
        "Merchants launching new product lines or category landing pages.",
      ],
      faqs: [
        {
          q: "Do you write in both English and Arabic?",
          a: "Yes. We write and adapt storefront and product content in both languages so neither audience receives awkward literal translations.",
        },
        {
          q: "Can you work from our existing product sheets?",
          a: "Yes. Verified product sheets, supplier specifications, and brand guidelines form the foundation of every content engagement.",
        },
      ],
    },
    integrations: {
      slug: "integrations",
      index: "05",
      category: "Connected Systems",
      title: "Business Tool Integration",
      shortTitle: "Tool Integrations",
      tagline: "Connect the tools behind your store so data moves reliably across operations.",
      summary:
        "We help connect your storefront with the operational tools your team relies on—reducing manual copy-pasting, sync errors, and disconnected workflows.",
      heroVisualLabel: "Operational Data Flow",
      heroMetrics: [
        { label: "Goal", value: "Reliable Data Sync" },
        { label: "Scope", value: "Store & Ops Tools" },
        { label: "Approach", value: "Clean & Maintainable" },
      ],
      deliverablesTitle: "Integration areas we support",
      deliverables: [
        {
          title: "Storefront & Fulfillment Workflows",
          description:
            "Connect order and shipping workflows so fulfillment teams receive accurate order information promptly.",
        },
        {
          title: "Catalog & Inventory Synchronization",
          description:
            "Configure structured data flows between spreadsheets, ERP or inventory tools, and your online storefront.",
        },
        {
          title: "Analytics & Tracking Hygiene",
          description:
            "Set up clean, verifiable event tracking and reporting foundations without bloating storefront performance.",
        },
        {
          title: "CRM & Customer Support Connections",
          description:
            "Link store order context with helpdesk or messaging tools so support teams can respond with full context.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Workflow & Tool Mapping",
          detail: "Audit the systems you currently use, where manual friction occurs, and what data must stay synchronized.",
        },
        {
          step: "02",
          title: "Configuration & Data Mapping",
          detail: "Implement native connectors, webhooks, or scoped integrations with clear field mapping and error handling.",
        },
        {
          step: "03",
          title: "Verification & Documentation",
          detail: "Test end-to-end data flow and document how each integration behaves so your team is never locked in the dark.",
        },
      ],
      idealFor: [
        "Teams spending hours manually copying orders, inventory counts, or customer details between tools.",
        "Merchants adding new shipping, accounting, or support platforms to an existing store.",
        "Operations leads who want clean documentation of how their store tools connect.",
      ],
      faqs: [
        {
          q: "Do you require proprietary middleware?",
          a: "No. We prefer native, well-supported connectors and clean standard APIs wherever possible so your stack stays maintainable and transparent.",
        },
        {
          q: "Can you audit our existing apps and integrations first?",
          a: "Yes. Often the highest-impact improvement is simplifying overlapping apps and fixing misconfigured data syncs.",
        },
      ],
    },
    operations: {
      slug: "operations",
      index: "06",
      category: "Operational Excellence",
      title: "E-Commerce Operational Support",
      shortTitle: "Operational Support",
      tagline: "Practical systems, processes, and day-to-day support for commerce teams.",
      summary:
        "Beyond storefront design, successful e-commerce depends on repeatable operations. We help structure workflows, documentation, and hands-on operational execution.",
      heroVisualLabel: "Commerce Operations Playbook",
      heroMetrics: [
        { label: "Focus", value: "Process & Execution" },
        { label: "Output", value: "Repeatable SOPs" },
        { label: "Control", value: "Merchant-Led" },
      ],
      deliverablesTitle: "How we support your operations",
      deliverables: [
        {
          title: "Catalog & Launch Checklists",
          description:
            "Repeatable workflows for onboarding new products, reviewing quality, and publishing seasonal releases cleanly.",
        },
        {
          title: "Operational Documentation (SOPs)",
          description:
            "Clear, practical runbooks for store updates, order exception handling, and routine catalog maintenance.",
        },
        {
          title: "Cross-Functional Coordination",
          description:
            "Bridge gaps between storefront changes, catalog data, content preparation, and connected business tools.",
        },
        {
          title: "Structured Operational Advisory",
          description:
            "Honest, practical guidance on prioritizing operational bottlenecks without over-engineering your stack.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "Operational Assessment",
          detail: "Identify where delays, manual rework, or inconsistent quality slow down your e-commerce team.",
        },
        {
          step: "02",
          title: "Workflow Design & Documentation",
          detail: "Define lightweight checklists, responsibilities, and quality gates tailored to your team size.",
        },
        {
          step: "03",
          title: "Ongoing Support & Iteration",
          detail: "Work alongside your team to execute key workflows and refine processes as your catalog grows.",
        },
      ],
      idealFor: [
        "Growing e-commerce teams transitioning from ad-hoc habits to documented, repeatable processes.",
        "Merchants coordinating multiple vendors, content contributors, or catalog updates.",
        "Store owners seeking a dependable operational partner rather than one-off freelancers.",
      ],
      faqs: [
        {
          q: "How is operational support different from store management?",
          a: "Store management focuses on executing storefront and catalog updates, while operational support also builds the underlying workflows, checklists, and cross-tool coordination your team relies on.",
        },
        {
          q: "Can we combine multiple services into one engagement?",
          a: "Yes. Many merchants start with store setup or catalog optimization and continue with ongoing management and operational support.",
        },
      ],
    },
  },
  ar: {
    "store-setup": {
      slug: "store-setup",
      index: "01",
      category: "تأسيس المتجر",
      title: "إعداد وتأسيس المتاجر الإلكترونية",
      shortTitle: "إعداد المتاجر",
      tagline: "أطلق متجراً إلكترونياً منظماً ومصمماً للتشغيل اليومي السلس.",
      summary:
        "نقوم بتهيئة واجهة المتجر، وهيكل التصنيفات والمجموعات، وإعدادات الدفع والشحن والسياسات الأساسية لينطلق عملك على أساس تشغيلي متين.",
      heroVisualLabel: "بنية إطلاق المتجر",
      heroMetrics: [
        { label: "النطاق", value: "البنية والإطلاق" },
        { label: "المنصات", value: "Shopify و سلة" },
        { label: "التسليم", value: "موثّق وجاهز" },
      ],
      deliverablesTitle: "ما نقوم بتهيئته وتسليمه",
      deliverables: [
        {
          title: "تهيئة القالب وتجربة التصفح",
          description:
            "تنسيق متجاوب يعكس هوية علامتك التجارية مع خطوط واضحة وتجربة تصفح مريحة على الجوال وسطح المكتب.",
        },
        {
          title: "هيكلة الكتالوج والتصنيفات",
          description:
            "بناء تصنيفات منطقية ومجموعات وخيارات تصفية تساعد المتسوق على الوصول للمنتجات بسهولة.",
        },
        {
          title: "إعدادات الشحن والضرائب والدفع",
          description:
            "ضبط مناطق الشحن وخيارات التوصيل وبوابات الدفع والإعدادات الإقليمية بشكل دقيق ومنظم.",
        },
        {
          title: "فحص الجودة قبل الإطلاق",
          description:
            "مراجعة شاملة لرحلة التصفح وسلة المشتريات والتوافق مع الجوال والإشعارات قبل فتح المتجر للعملاء.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "فهم المتطلبات والكتالوج",
          detail: "مراجعة منتجاتك، والأسواق المستهدفة، ومتطلبات اللغة، وآلية الشحن والتسليم.",
        },
        {
          step: "02",
          title: "بناء الواجهة والإعدادات",
          detail: "تهيئة أقسام المتجر والتصنيفات ومناطق الشحن وطرق الدفع والصفحات الأساسية.",
        },
        {
          step: "03",
          title: "الاختبار والتسليم",
          detail: "اختبار التجربة على مختلف الأجهزة والتحقق من الإعدادات وتقديم إرشادات واضحة لفريقك.",
        },
      ],
      idealFor: [
        "العلامات التجارية الجديدة التي تستعد لإطلاق متجرها الإلكتروني الأول.",
        "المتاجر التقليدية أو التي تبيع عبر الشبكات الاجتماعية وترغب بالانتقال لمتجر إلكتروني متكامل.",
        "التجار الذين يرغبون في إعادة بناء متجرهم على هيكل أكثر تنظيماً ووضوحاً.",
      ],
      faqs: [
        {
          q: "على أي منصات تقومون بتأسيس المتاجر؟",
          a: "نركز بشكل أساسي على Shopify وسلة، مع تكييف الإعدادات بما يناسب سوقك ومتطلباتك التشغيلية.",
        },
        {
          q: "هل تدعمون المتاجر ثنائية اللغة (العربية والإنجليزية)؟",
          a: "نعم، نهيئ القوائم والتخطيطات المتوافقة مع اتجاه اليمين لليسار (RTL) والصفحات المترجمة بصياغة طبيعية للغتين.",
        },
      ],
    },
    "store-management": {
      slug: "store-management",
      index: "02",
      category: "التشغيل المستمر",
      title: "إدارة المتاجر الإلكترونية",
      shortTitle: "إدارة المتاجر",
      tagline: "تنفيذ منضبط ومستمر للحفاظ على كفاءة متجرك الإلكتروني.",
      summary:
        "نتولى تحديثات العرض الموسمي، وصيانة الكتالوج، والفحص الدوري لسلامة المتجر حتى يتفرغ فريقك للنمو واتخاذ القرارات الاستراتيجية.",
      heroVisualLabel: "لوحة الإيقاع التشغيلي",
      heroMetrics: [
        { label: "الوتيرة", value: "أسبوعية وموسمية" },
        { label: "التركيز", value: "سلامة الكتالوج والواجهة" },
        { label: "التقارير", value: "سجلات عمل واضحة" },
      ],
      deliverablesTitle: "نطاق إدارة المتجر المستمرة",
      deliverables: [
        {
          title: "تحديثات العرض والمجموعات",
          description:
            "تحديث المجموعات المميزة والحملات الموسمية والبانرات وأقسام الصفحة الرئيسية بدقة وانتظام.",
        },
        {
          title: "تنظيم الكتالوج والمخزون",
          description:
            "إضافة المنتجات الجديدة، وأرشفة المنتجات المتوقفة بسلاسة، وتحديث الأسعار ومنع الروابط المعطلة.",
        },
        {
          title: "فحوصات سلامة المتجر",
          description:
            "مراجعة دورية للروابط المعطلة والأقسام القديمة وتجربة الجوال واستمرارية مسار إتمام الطلب.",
        },
        {
          title: "توثيق التعديلات بشفافية",
          description:
            "ملخصات واضحة للتحديثات المنجزة والمدخلات المطلوبة من الكتالوج والخطوات التالية المقترحة.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "مراجعة الوضع الحالي للمتجر",
          detail: "توثيق الإعدادات الحالية والتطبيقات المفعّلة ومعايير الكتالوج والمهام المتكررة.",
        },
        {
          step: "02",
          title: "تحديد إيقاع العمل",
          detail: "وضع جدول واضح لتحديثات الكتالوج وتغييرات الحملات وفحوصات الجودة الدورية.",
        },
        {
          step: "03",
          title: "التنفيذ المستمر والمراجعة",
          detail: "تنفيذ التحديثات بدقة ومراجعة الأولويات التشغيلية مع فريقك بشكل منتظم.",
        },
      ],
      idealFor: [
        "المتاجر النامية التي تضيف منتجات جديدة أو تجري تحديثات موسمية باستمرار.",
        "المؤسسون الباحثون عن تنفيذ يومي موثوق دون الحاجة لتوظيف فريق تشغيل داخلي كامل.",
        "الفرق التي تتطلب معايير جودة ثابتة في كل تحديث يُنشر على المتجر.",
      ],
      faqs: [
        {
          q: "هل يتم نشر أي تغييرات دون موافقتنا؟",
          a: "لا، نعمل ضمن ضوابط واضحة ونقاط اعتماد متفق عليها لتحتفظ دائماً بالرؤية والتحكم الكاملين في متجرك.",
        },
        {
          q: "هل تشمل إدارة المتجر تحديثات صفحات المنتجات؟",
          a: "نعم، تحديث المنتجات وتعديلات العرض جزء أساسي من الإدارة، ويمكن دمجها مع خدمة تحسين قوائم المنتجات بشكل أعمق.",
        },
      ],
    },
    "product-optimization": {
      slug: "product-optimization",
      index: "03",
      category: "جودة الكتالوج",
      title: "تحسين قوائم وصفحات المنتجات",
      shortTitle: "تحسين المنتجات",
      tagline: "صفحات منتجات واضحة ومكتملة ومتسقة مبنية على بيانات كتالوج موثّقة.",
      summary:
        "نراجع ونحسّن عناوين المنتجات، والخصائص، والأوصاف، وهيكلة الخيارات لتمنح المتسوق كل ما يحتاجه لاتخاذ قرار شراء واثق.",
      heroVisualLabel: "التحقق من خصائص الكتالوج",
      heroMetrics: [
        { label: "المنهجية", value: "تدقيق مبني على البيانات" },
        { label: "النطاق", value: "العناوين والمواصفات والبنية" },
        { label: "المعيار", value: "اتساق عبر جميع المنتجات" },
      ],
      deliverablesTitle: "كيف نرتقي بصفحات منتجاتك",
      deliverables: [
        {
          title: "تدقيق اكتمال بيانات الكتالوج",
          description:
            "تحديد المواصفات الناقصة، وأنماط التسمية غير المتسقة، وخيارات المنتجات غير الواضحة، والفجوات المعلوماتية.",
        },
        {
          title: "هيكلة العناوين وتسلسل المعلومات",
          description:
            "تنظيم العناوين وأبرز المزايا والتفاصيل الفنية ليفهم المشتري طبيعة المنتج وملاءمته فوراً.",
        },
        {
          title: "توحيد الخصائص والمتغيرات",
          description:
            "توحيد المقاسات والألوان والمواد وخصائص SKU لتحسين التصفية والبحث وسهولة صيانة الكتالوج.",
        },
        {
          title: "بيانات وصفية دقيقة لمحركات البحث",
          description:
            "كتابة عناوين صفحات وأوصاف ونصوص بديلة للصور بالاستناد التام إلى مواصفات المنتج الفعلية.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "فحص الكتالوج",
          detail: "مراجعة صفحات المنتجات وحقول الكتالوج الحالية لرصد الاختلالات والمعلومات الناقصة.",
        },
        {
          step: "02",
          title: "وضع معايير موحدة",
          detail: "تحديد قالب ومعيار واضح لكل فئة منتجات لضمان اتساق العرض عبر المتجر بالكامل.",
        },
        {
          step: "03",
          title: "التحسين والمراجعة",
          detail: "تطبيق التحسينات المعتمدة على المجموعات ذات الأولوية والتحقق من دقتها مقابل سجلات الكتالوج.",
        },
      ],
      idealFor: [
        "التجار ذوو الكتالوجات الكبيرة أو المستوردة من موردين بنصوص غير متسقة أو ناقصة.",
        "المتاجر التي تتكرر فيها أسئلة العملاء قبل الشراء بسبب نقص التفاصيل في صفحة المنتج.",
        "الفرق التي تستعد لتوسيع كتالوجها عبر فئات جديدة أو لغات متعددة.",
      ],
      faqs: [
        {
          q: "ما علاقة هذه الخدمة بأداة Product Studio؟",
          a: "تعتمد خدمتنا المباشرة اليوم على نفس مبادئ التدقيق المنهجي، بينما نطوّر Product Studio لتكون أداة SaaS مخصصة تساعد تجار Shopify وسلة على تدقيق صفحات المنتجات وشرح النتائج على نطاق أوسع.",
        },
        {
          q: "هل تقومون بتخمين المواصفات إذا كانت ناقصة في الكتالوج؟",
          a: "أبداً. عند وجود بيانات ناقصة، نوضح ذلك بشكل صريح ليتم تأكيدها من سجلاتك أو من المورد قبل النشر.",
        },
      ],
    },
    "content-creation": {
      slug: "content-creation",
      index: "04",
      category: "المحتوى التجاري",
      title: "صناعة محتوى التجارة الإلكترونية",
      shortTitle: "صناعة المحتوى",
      tagline: "محتوى تجاري هادف وواضح مكتوب للمتسوق الحقيقي بدون حشو.",
      summary:
        "نكتب أوصاف المنتجات، ومقدمات المجموعات، وأدلة الشراء، وصفحات العلامة التجارية بعربية وإنجليزية طبيعية تعزز الوضوح والثقة.",
      heroVisualLabel: "نظام التحرير ثنائي اللغة",
      heroMetrics: [
        { label: "اللغات", value: "العربية والإنجليزية" },
        { label: "الأسلوب", value: "واضح ومتسق مع العلامة" },
        { label: "المخرجات", value: "نصوص المنتجات والواجهة" },
      ],
      deliverablesTitle: "محتوى مصمم لوضوح الشراء",
      deliverables: [
        {
          title: "أوصاف المنتجات ونصوص المزايا",
          description:
            "نصوص دقيقة وسهلة القراءة تبرز التفاصيل العملية والخامات وطريقة الاستخدام والعناية.",
        },
        {
          title: "محتوى المجموعات وصفحات الهبوط",
          description:
            "صياغة مركزة لصفحات التصنيفات والإطلاقات الموسمية وصفحات العلامة التجارية لتوجيه المتسوق بسلاسة.",
        },
        {
          title: "صياغة ثنائية اللغة (عربي / إنجليزي)",
          description:
            "محتوى يقرأ بطبيعته وسلاسته في كلتا اللغتين بدلاً من الترجمة الحرفية الجامدة.",
        },
        {
          title: "أدلة الشراء والأسئلة الشائعة",
          description:
            "محتوى إرشادي قبل الشراء يقلل التردد ويساعد العملاء على اختيار المنتج الأنسب.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "مراجعة نبرة العلامة والكتالوج",
          detail: "الاتفاق على الأسلوب والمصطلحات وحقائق المنتجات وأبرز أسئلة العملاء قبل الكتابة.",
        },
        {
          step: "02",
          title: "الكتابة والصياغة ثنائية اللغة",
          detail: "إعداد نصوص منظمة للقراءة الرقمية بالعربية أو الإنجليزية أو كلتيهما.",
        },
        {
          step: "03",
          title: "المراجعة والتهيئة للنشر",
          detail: "تنقيح المحتوى وفق ملاحظاتك وتنسيقه بما يتلاءم مع قوالب متجرك.",
        },
      ],
      idealFor: [
        "العلامات التي ترغب في استبدال النصوص الجاهزة من الموردين بمحتوى أصيل وواضح.",
        "المتاجر ثنائية اللغة التي تحتاج إلى مستوى احترافي متكافئ في العربية والإنجليزية.",
        "التجار الذين يستعدون لإطلاق خطوط منتجات جديدة أو صفحات تصنيفات محدثة.",
      ],
      faqs: [
        {
          q: "هل تكتبون المحتوى بالعربية والإنجليزية معاً؟",
          a: "نعم، نكتب ونكيّف محتوى المتجر والمنتجات بكلتا اللغتين بحيث لا يحصل أي جمهور على ترجمة حرفية ركيكة.",
        },
        {
          q: "هل يمكنكم الاعتماد على ملفات المنتجات الحالية لدينا؟",
          a: "بالتأكيد، تشكل ملفات المنتجات المعتمدة ومواصفات الموردين وإرشادات العلامة الأساس لكل مشروع محتوى.",
        },
      ],
    },
    integrations: {
      slug: "integrations",
      index: "05",
      category: "الأنظمة المترابطة",
      title: "ربط وتكامل أدوات الأعمال",
      shortTitle: "ربط الأدوات",
      tagline: "اربط الأدوات التي تدير متجرك لتتدفق البيانات بموثوقية بين عملياتك.",
      summary:
        "نساعدك على ربط متجرك بالأدوات التشغيلية التي يعتمد عليها فريقك، مما يقلل النسخ اليدوي وأخطاء المزامنة والأنظمة المنفصلة.",
      heroVisualLabel: "تدفق البيانات التشغيلية",
      heroMetrics: [
        { label: "الهدف", value: "مزامنة بيانات موثوقة" },
        { label: "النطاق", value: "المتجر وأدوات التشغيل" },
        { label: "المنهجية", value: "نظيفة وقابلة للصيانة" },
      ],
      deliverablesTitle: "مجالات التكامل التي ندعمها",
      deliverables: [
        {
          title: "ربط المتجر بسير عمل الشحن والتنفيذ",
          description:
            "ربط تدفق الطلبات والشحن لضمان وصول بيانات الطلب الدقيقة إلى فريق التجهيز في الوقت المناسب.",
        },
        {
          title: "مزامنة الكتالوج والمخزون",
          description:
            "تهيئة تدفق بيانات منظم بين الجداول أو أنظمة المخزون وواجهة متجرك الإلكتروني.",
        },
        {
          title: "تهيئة القياس والتحليلات بنظافة",
          description:
            "إعداد تتبع واضح وقابل للتحقق دون إثقال سرعة المتجر بأكواد زائدة.",
        },
        {
          title: "ربط أدوات خدمة العملاء و CRM",
          description:
            "ربط بيانات الطلبات بأدوات الدعم لتمكين فريق خدمة العملاء من الرد بسياق كامل.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "رسم خريطة الأدوات وسير العمل",
          detail: "مراجعة الأنظمة المستخدمة حالياً وتحديد نقاط العمل اليدوي والبيانات الواجب مزامنتها.",
        },
        {
          step: "02",
          title: "التهيئة وربط الحقول",
          detail: "تطبيق الروابط الأصلية أو واجهات الربط المحددة مع مطابقة دقيقة للحقول ومعالجة الأخطاء.",
        },
        {
          step: "03",
          title: "التحقق والتوثيق",
          detail: "اختبار تدفق البيانات بالكامل وتوثيق آلية عمل كل تكامل ليظل واضحاً لفريقك.",
        },
      ],
      idealFor: [
        "الفرق التي تقضي ساعات في نقل الطلبات أو أرقام المخزون يدوياً بين الأدوات.",
        "التجار الذين يضيفون أدوات شحن أو محاسبة أو دعم فني جديدة لمتجرهم الحالي.",
        "مسؤولو التشغيل الباحثون عن توثيق واضح لكيفية ترابط أنظمة المتجر.",
      ],
      faqs: [
        {
          q: "هل تفرضون استخدام برمجيات وسيطة مغلقة؟",
          a: "لا، نفضل الروابط الأصلية المدعومة وواجهات الربط القياسية كلما أمكن للحفاظ على بساطة وشفافية بنيتك التقنية.",
        },
        {
          q: "هل يمكن البدء بمراجعة التطبيقات والتكاملات الحالية؟",
          a: "نعم، كثيراً ما يكون الأثر الأكبر في تبسيط التطبيقات المتداخلة وإصلاح إعدادات المزامنة الخاطئة.",
        },
      ],
    },
    operations: {
      slug: "operations",
      index: "06",
      category: "الكفاءة التشغيلية",
      title: "الدعم التشغيلي للتجارة الإلكترونية",
      shortTitle: "الدعم التشغيلي",
      tagline: "أنظمة عملية، وإجراءات واضحة، ودعم يومي لفرق التجارة الإلكترونية.",
      summary:
        "نجاح التجارة الإلكترونية يتجاوز تصميم الواجهة ليعتمد على تشغيل قابل للتكرار. نساعدك في بناء سير العمل والتوثيق والتنفيذ التشغيلي العملي.",
      heroVisualLabel: "دليل عمليات التجارة",
      heroMetrics: [
        { label: "التركيز", value: "الإجراءات والتنفيذ" },
        { label: "المخرجات", value: "أدلة تشغيل قابلة للتكرار" },
        { label: "التحكم", value: "بقيادة التاجر" },
      ],
      deliverablesTitle: "كيف ندعم عملياتك التشغيلية",
      deliverables: [
        {
          title: "قوائم فحص الكتالوج والإطلاق",
          description:
            "خطوات متكررة وواضحة لإضافة المنتجات الجديدة ومراجعة الجودة ونشر الإطلاقات الموسمية بدقة.",
        },
        {
          title: "توثيق إجراءات التشغيل (SOPs)",
          description:
            "أدلة عملية مختصرة لتحديثات المتجر ومعالجة استثناءات الطلبات وصيانة الكتالوج الدورية.",
        },
        {
          title: "التنسيق بين المسارات المختلفة",
          description:
            "سد الفجوات بين تحديثات الواجهة وبيانات الكتالوج وإعداد المحتوى والأدوات المترابطة.",
        },
        {
          title: "استشارات تشغيلية عملية",
          description:
            "توجيه صريح وواقعي لمعالجة الاختناقات التشغيلية دون تعقيد غير مبرر في الأدوات.",
        },
      ],
      processSteps: [
        {
          step: "01",
          title: "التقييم التشغيلي",
          detail: "تحديد مواضع التأخير أو إعادة العمل اليدوي أو تفاوت الجودة التي تبطئ فريقك.",
        },
        {
          step: "02",
          title: "تصميم الإجراءات والتوثيق",
          detail: "إعداد قوائم فحص خفيفة وتوزيع مسؤوليات ومعايير جودة تناسب حجم فريقك.",
        },
        {
          step: "03",
          title: "الدعم المستمر والتطوير",
          detail: "العمل إلى جانب فريقك لتنفيذ المسارات الأساسية وتحسين الإجراءات مع توسع الكتالوج.",
        },
      ],
      idealFor: [
        "فرق التجارة الإلكترونية النامية التي تنتقل من العمل العشوائي إلى إجراءات موثّقة.",
        "التجار الذين ينسقون بين عدة موردين أو كتّاب محتوى وتحديثات كتالوج متزامنة.",
        "أصحاب المتاجر الباحثين عن شريك تشغيلي موثوق بدلاً من تعاملات متفرقة.",
      ],
      faqs: [
        {
          q: "ما الفرق بين الدعم التشغيلي وإدارة المتجر؟",
          a: "تركز إدارة المتجر على تنفيذ التحديثات اليومية للواجهة والكتالوج، بينما يشمل الدعم التشغيلي أيضاً بناء الإجراءات وأدلة العمل والتنسيق بين الأدوات التي يعتمد عليها فريقك.",
        },
        {
          q: "هل يمكن الجمع بين أكثر من خدمة في تعاقد واحد؟",
          a: "نعم، يبدأ العديد من التجار بإعداد المتجر أو تحسين الكتالوج ثم يستمرون بالإدارة والدعم التشغيلي.",
        },
      ],
    },
  },
};
