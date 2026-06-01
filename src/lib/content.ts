import {
  Braces,
  BriefcaseBusiness,
  Calculator,
  Code2,
  FileCode2,
  FileText,
  Globe2,
  ImageIcon,
  Link2,
  Mail,
  Megaphone,
  Paintbrush,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Tags,
  TextCursorInput,
  Wand2
} from "lucide-react";

export type ToolCategory = {
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
};

export type ToolDefinition = {
  slug: string;
  title: string;
  category: string;
  description: string;
  shortDescription: string;
  popularity: number;
  inputLabel: string;
  outputLabel: string;
  placeholder: string;
  exampleInput: string;
  trustNote: string;
  updatedAt: string;
  keywords: string[];
  related: string[];
  faqs: { question: string; answer: string }[];
  premium?: boolean;
};

export type ServiceDefinition = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  startingPrice: string;
  benefits: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
};

export type BlogPostDefinition = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readingTime: string;
  featured: boolean;
  author: string;
  body: string[];
};

export const siteConfig = {
  name: "ToolForge",
  description:
    "Fast online tools, practical business services, and editable resources for teams that need dependable output.",
  email: "hello@toolforge.example",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://toolforge.example",
  social: {
    twitter: "https://x.com/toolforge",
    linkedin: "https://www.linkedin.com/company/toolforge"
  }
};

export const categoryIcons = {
  "developer-tools": Code2,
  "text-tools": FileText,
  "image-tools": ImageIcon,
  "marketing-tools": Megaphone,
  "business-tools": BriefcaseBusiness
};

export const toolCategories: ToolCategory[] = [
  {
    slug: "developer-tools",
    name: "Developer Tools",
    description: "Format, validate, decode, and generate code-friendly output.",
    icon: "Code2",
    color: "from-indigo-500 to-sky-500"
  },
  {
    slug: "text-tools",
    name: "Text Tools",
    description: "Clean, compare, count, and transform text with confidence.",
    icon: "FileText",
    color: "from-emerald-500 to-teal-500"
  },
  {
    slug: "image-tools",
    name: "Image Tools",
    description: "Create practical visual assets and service-ready briefs.",
    icon: "ImageIcon",
    color: "from-fuchsia-500 to-rose-500"
  },
  {
    slug: "marketing-tools",
    name: "Marketing Tools",
    description: "Generate campaign tags, metadata, and website files.",
    icon: "Megaphone",
    color: "from-amber-500 to-orange-500"
  },
  {
    slug: "business-tools",
    name: "Business Tools",
    description: "Quick calculators and document helpers for daily work.",
    icon: "BriefcaseBusiness",
    color: "from-violet-500 to-purple-500"
  }
];

const commonToolFaq = (title: string) => [
  {
    question: `Is the ${title} free to use?`,
    answer: "Yes. The core tool is available without an account, and the result can be copied immediately."
  },
  {
    question: "Is my data stored?",
    answer:
      "Most tool operations run in your browser session. If a server-side feature is later required, the page will clearly explain what is processed."
  },
  {
    question: "Can I use the output commercially?",
    answer:
      "Generated utility output is yours to use. Always review legal, financial, or compliance-sensitive output before publishing it."
  }
];

export const tools: ToolDefinition[] = [
  {
    slug: "json-formatter",
    title: "JSON Formatter & Validator",
    category: "developer-tools",
    description: "Format JSON, validate syntax, and inspect parse errors with clear messages.",
    shortDescription: "Format and validate JSON data.",
    popularity: 100,
    inputLabel: "JSON input",
    outputLabel: "Formatted JSON",
    placeholder: "{\"name\":\"ToolForge\",\"reliable\":true}",
    exampleInput: "{\"name\":\"ToolForge\",\"tools\":[\"formatter\",\"validator\"],\"active\":true}",
    trustNote: "JSON is parsed with the browser runtime and only valid JSON is formatted.",
    updatedAt: "2026-05-21",
    keywords: ["json formatter", "json validator", "developer tool"],
    related: ["json-to-typescript", "base64-encode-decode", "jwt-decoder"],
    faqs: commonToolFaq("JSON Formatter")
  },
  {
    slug: "html-beautifier",
    title: "HTML Beautifier",
    category: "developer-tools",
    description: "Cleanly indent HTML snippets for easier reading and review.",
    shortDescription: "Clean and format HTML code.",
    popularity: 92,
    inputLabel: "HTML input",
    outputLabel: "Beautified HTML",
    placeholder: "<main><h1>Hello</h1><p>World</p></main>",
    exampleInput: "<section><h2>Features</h2><ul><li>Fast</li><li>Reliable</li></ul></section>",
    trustNote: "The beautifier preserves text content while improving indentation for common markup.",
    updatedAt: "2026-05-21",
    keywords: ["html beautifier", "html formatter"],
    related: ["css-beautifier", "javascript-beautifier", "json-formatter"],
    faqs: commonToolFaq("HTML Beautifier")
  },
  {
    slug: "css-beautifier",
    title: "CSS Beautifier",
    category: "developer-tools",
    description: "Format CSS declarations, selectors, and rules into readable blocks.",
    shortDescription: "Format CSS stylesheets.",
    popularity: 85,
    inputLabel: "CSS input",
    outputLabel: "Beautified CSS",
    placeholder: ".card{display:flex;color:#111}",
    exampleInput: ".hero{display:grid;gap:24px}.hero h1{font-size:64px;line-height:1}",
    trustNote: "CSS is formatted with conservative spacing rules and no semantic rewriting.",
    updatedAt: "2026-05-21",
    keywords: ["css beautifier", "css formatter"],
    related: ["html-beautifier", "javascript-beautifier", "json-formatter"],
    faqs: commonToolFaq("CSS Beautifier")
  },
  {
    slug: "javascript-beautifier",
    title: "JavaScript Beautifier",
    category: "developer-tools",
    description: "Make JavaScript snippets easier to scan with consistent indentation.",
    shortDescription: "Format JavaScript snippets.",
    popularity: 88,
    inputLabel: "JavaScript input",
    outputLabel: "Beautified JavaScript",
    placeholder: "function hello(){return 'ToolForge'}",
    exampleInput: "const tools=['json','css'];tools.forEach((tool)=>console.log(tool));",
    trustNote: "Formatting is syntax-aware for common JavaScript patterns and does not execute code.",
    updatedAt: "2026-05-21",
    keywords: ["javascript beautifier", "js formatter"],
    related: ["html-beautifier", "css-beautifier", "json-formatter"],
    faqs: commonToolFaq("JavaScript Beautifier")
  },
  {
    slug: "sql-formatter",
    title: "SQL Formatter",
    category: "developer-tools",
    description: "Format SQL queries with clear line breaks and keyword casing.",
    shortDescription: "Format SQL queries.",
    popularity: 76,
    inputLabel: "SQL input",
    outputLabel: "Formatted SQL",
    placeholder: "select id,name from users where active=true order by name",
    exampleInput: "select orders.id,users.email from orders join users on users.id=orders.user_id where orders.total>100",
    trustNote: "SQL is formatted as text only and is never executed.",
    updatedAt: "2026-05-20",
    keywords: ["sql formatter", "format sql"],
    related: ["json-formatter", "regex-tester", "url-encode-decode"],
    faqs: commonToolFaq("SQL Formatter")
  },
  {
    slug: "base64-encode-decode",
    title: "Base64 Encode/Decode",
    category: "developer-tools",
    description: "Encode plain text to Base64 or decode Base64 into readable text.",
    shortDescription: "Encode or decode Base64 strings.",
    popularity: 94,
    inputLabel: "Text or Base64 input",
    outputLabel: "Converted output",
    placeholder: "ToolForge",
    exampleInput: "ToolForge utilities",
    trustNote: "Conversion uses standard Base64 encoding and reports invalid decode input clearly.",
    updatedAt: "2026-05-22",
    keywords: ["base64 encode", "base64 decode"],
    related: ["url-encode-decode", "jwt-decoder", "json-formatter"],
    faqs: commonToolFaq("Base64 Tool")
  },
  {
    slug: "url-encode-decode",
    title: "URL Encode/Decode",
    category: "developer-tools",
    description: "Safely encode URL components or decode encoded strings.",
    shortDescription: "Encode and decode URL text.",
    popularity: 78,
    inputLabel: "URL text input",
    outputLabel: "Converted URL text",
    placeholder: "hello world & campaign=spring",
    exampleInput: "https://example.com/search?q=tool forge&sort=new",
    trustNote: "Output is generated with standard URL component encoding APIs.",
    updatedAt: "2026-05-22",
    keywords: ["url encode", "url decode"],
    related: ["base64-encode-decode", "utm-builder", "slug-generator"],
    faqs: commonToolFaq("URL Encoder")
  },
  {
    slug: "jwt-decoder",
    title: "JWT Decoder",
    category: "developer-tools",
    description: "Decode JWT headers and payloads without verifying or executing them.",
    shortDescription: "Decode JWT header and payload.",
    popularity: 83,
    inputLabel: "JWT input",
    outputLabel: "Decoded JWT",
    placeholder: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    exampleInput:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ0b29sZm9yZ2UiLCJyb2xlIjoiZWRpdG9yIn0.signature",
    trustNote: "The decoder only reads the token structure; it does not validate signatures or grant access.",
    updatedAt: "2026-05-22",
    keywords: ["jwt decoder", "decode jwt"],
    related: ["base64-encode-decode", "json-formatter", "json-to-typescript"],
    faqs: commonToolFaq("JWT Decoder")
  },
  {
    slug: "regex-tester",
    title: "Regex Tester",
    category: "developer-tools",
    description: "Test a regular expression against sample text and inspect matches.",
    shortDescription: "Test regex matches safely.",
    popularity: 73,
    inputLabel: "Pattern and text",
    outputLabel: "Match results",
    placeholder: "/tool\\w+/gi\nToolForge tools for teams",
    exampleInput: "/tool\\w+/gi\nToolForge tools for teams",
    trustNote: "Regex patterns run locally with guarded error handling for invalid expressions.",
    updatedAt: "2026-05-19",
    keywords: ["regex tester", "regular expression tester"],
    related: ["javascript-beautifier", "text-compare", "duplicate-line-remover"],
    faqs: commonToolFaq("Regex Tester")
  },
  {
    slug: "json-to-typescript",
    title: "JSON to TypeScript Converter",
    category: "developer-tools",
    description: "Generate a TypeScript interface from a representative JSON object.",
    shortDescription: "Convert JSON to TypeScript types.",
    popularity: 81,
    inputLabel: "JSON input",
    outputLabel: "TypeScript interface",
    placeholder: "{\"id\":1,\"name\":\"ToolForge\"}",
    exampleInput: "{\"id\":1,\"name\":\"ToolForge\",\"tags\":[\"tools\",\"seo\"],\"active\":true}",
    trustNote: "Generated types are inferred from sample values and should be reviewed for production APIs.",
    updatedAt: "2026-05-18",
    keywords: ["json to typescript", "typescript interface generator"],
    related: ["json-formatter", "javascript-beautifier", "jwt-decoder"],
    faqs: commonToolFaq("JSON to TypeScript Converter")
  },
  {
    slug: "case-converter",
    title: "Case Converter",
    category: "text-tools",
    description: "Convert text between uppercase, lowercase, title case, sentence case, camel case, and kebab case.",
    shortDescription: "Convert text capitalization.",
    popularity: 90,
    inputLabel: "Text input",
    outputLabel: "Converted cases",
    placeholder: "smart tools for smarter work",
    exampleInput: "smart tools for smarter work",
    trustNote: "The converter uses predictable text rules and shows multiple useful formats at once.",
    updatedAt: "2026-05-21",
    keywords: ["case converter", "uppercase lowercase"],
    related: ["slug-generator", "word-counter", "character-counter"],
    faqs: commonToolFaq("Case Converter")
  },
  {
    slug: "character-counter",
    title: "Character Counter",
    category: "text-tools",
    description: "Count characters, words, sentences, paragraphs, and estimated reading time.",
    shortDescription: "Count text length and readability.",
    popularity: 87,
    inputLabel: "Text input",
    outputLabel: "Text statistics",
    placeholder: "Paste your text here...",
    exampleInput: "ToolForge helps teams format, generate, and validate everyday work faster.",
    trustNote: "Counts are calculated directly from the provided text with transparent labels.",
    updatedAt: "2026-05-21",
    keywords: ["character counter", "word counter"],
    related: ["word-counter", "case-converter", "duplicate-line-remover"],
    faqs: commonToolFaq("Character Counter")
  },
  {
    slug: "word-counter",
    title: "Word Counter",
    category: "text-tools",
    description: "Get word count, keyword density, and concise writing statistics.",
    shortDescription: "Count words and density.",
    popularity: 84,
    inputLabel: "Text input",
    outputLabel: "Word statistics",
    placeholder: "Paste content to count words...",
    exampleInput: "Reliable online tools should be fast, private, accurate, and simple to use.",
    trustNote: "Word statistics use simple tokenization so the output is easy to audit.",
    updatedAt: "2026-05-21",
    keywords: ["word counter", "keyword density"],
    related: ["character-counter", "case-converter", "text-compare"],
    faqs: commonToolFaq("Word Counter")
  },
  {
    slug: "duplicate-line-remover",
    title: "Duplicate Line Remover",
    category: "text-tools",
    description: "Remove repeated lines while preserving the first occurrence and order.",
    shortDescription: "Remove duplicate text lines.",
    popularity: 72,
    inputLabel: "Lines input",
    outputLabel: "Unique lines",
    placeholder: "apple\nbanana\napple",
    exampleInput: "json formatter\ncase converter\njson formatter\nutm builder",
    trustNote: "The first instance of every exact line is preserved to avoid unexpected reordering.",
    updatedAt: "2026-05-20",
    keywords: ["duplicate line remover", "remove duplicate lines"],
    related: ["text-compare", "case-converter", "word-counter"],
    faqs: commonToolFaq("Duplicate Line Remover")
  },
  {
    slug: "text-compare",
    title: "Text Compare",
    category: "text-tools",
    description: "Compare two text blocks and highlight line-level differences.",
    shortDescription: "Compare text differences.",
    popularity: 68,
    inputLabel: "Original and revised text",
    outputLabel: "Comparison summary",
    placeholder: "Original text\n---\nRevised text",
    exampleInput: "Fast tools for teams\n---\nFast reliable tools for teams",
    trustNote: "Comparison is line-based and reports added, removed, and unchanged lines.",
    updatedAt: "2026-05-19",
    keywords: ["text compare", "diff checker"],
    related: ["duplicate-line-remover", "regex-tester", "word-counter"],
    faqs: commonToolFaq("Text Compare")
  },
  {
    slug: "slug-generator",
    title: "Slug Generator",
    category: "text-tools",
    description: "Create clean URL slugs from titles, headings, and campaign names.",
    shortDescription: "Generate URL-friendly slugs.",
    popularity: 89,
    inputLabel: "Title input",
    outputLabel: "Generated slug",
    placeholder: "Smart Tools for Smarter Work",
    exampleInput: "Smart Tools for Smarter Work",
    trustNote: "Slugs are lowercase, ASCII-safe, and stripped of punctuation.",
    updatedAt: "2026-05-21",
    keywords: ["slug generator", "url slug"],
    related: ["case-converter", "url-encode-decode", "meta-tag-generator"],
    faqs: commonToolFaq("Slug Generator")
  },
  {
    slug: "password-generator",
    title: "Password Generator",
    category: "text-tools",
    description: "Generate strong random passwords with length and character guidance.",
    shortDescription: "Generate strong passwords.",
    popularity: 93,
    inputLabel: "Options",
    outputLabel: "Generated passwords",
    placeholder: "length=20",
    exampleInput: "length=20",
    trustNote: "Passwords are generated in the browser using available cryptographic randomness.",
    updatedAt: "2026-05-22",
    keywords: ["password generator", "strong password"],
    related: ["uuid-generator", "base64-encode-decode", "character-counter"],
    faqs: commonToolFaq("Password Generator")
  },
  {
    slug: "uuid-generator",
    title: "UUID Generator",
    category: "text-tools",
    description: "Generate RFC 4122 version 4 UUID values for testing, records, and prototypes.",
    shortDescription: "Generate UUID values.",
    popularity: 80,
    inputLabel: "Quantity",
    outputLabel: "Generated UUIDs",
    placeholder: "5",
    exampleInput: "5",
    trustNote: "UUIDs use browser crypto APIs when available and are generated only on request.",
    updatedAt: "2026-05-22",
    keywords: ["uuid generator", "guid generator"],
    related: ["password-generator", "slug-generator", "json-to-typescript"],
    faqs: commonToolFaq("UUID Generator")
  },
  {
    slug: "qr-code-generator",
    title: "QR Code Generator",
    category: "image-tools",
    description: "Generate a scannable QR code as an SVG data URL for links, text, and contact snippets.",
    shortDescription: "Create QR codes instantly.",
    popularity: 91,
    inputLabel: "QR content",
    outputLabel: "QR code data",
    placeholder: "https://toolforge.example",
    exampleInput: "https://toolforge.example/tools",
    trustNote: "QR data is generated from exactly the text you provide; review destination URLs before sharing.",
    updatedAt: "2026-05-22",
    keywords: ["qr code generator", "create qr code"],
    related: ["url-encode-decode", "utm-builder", "logo-creator"],
    faqs: commonToolFaq("QR Code Generator")
  },
  {
    slug: "logo-creator",
    title: "Logo Creator",
    category: "image-tools",
    description: "Create a simple text-based SVG logo concept with colors, initials, and a downloadable result.",
    shortDescription: "Generate simple logo concepts.",
    popularity: 69,
    inputLabel: "Brand brief",
    outputLabel: "SVG logo concept",
    placeholder: "Brand: Forge Studio\nStyle: premium, blue, minimal",
    exampleInput: "Brand: Forge Studio\nStyle: premium, blue, minimal",
    trustNote: "The generator creates a starter SVG concept; custom trademark checks and brand refinement are recommended.",
    updatedAt: "2026-05-18",
    keywords: ["logo creator", "logo generator"],
    related: ["sticker-creator", "email-signature-generator", "logo-creation-service"],
    faqs: commonToolFaq("Logo Creator")
  },
  {
    slug: "sticker-creator",
    title: "Sticker Creator",
    category: "image-tools",
    description: "Turn a short phrase into a playful SVG sticker concept for campaigns and social posts.",
    shortDescription: "Create text sticker concepts.",
    popularity: 62,
    inputLabel: "Sticker text",
    outputLabel: "SVG sticker concept",
    placeholder: "Launch Ready",
    exampleInput: "Launch Ready",
    trustNote: "Sticker output is a simple SVG concept designed for quick ideation.",
    updatedAt: "2026-05-18",
    keywords: ["sticker creator", "sticker maker"],
    related: ["logo-creator", "photo-restoration", "sticker-creation-service"],
    faqs: commonToolFaq("Sticker Creator")
  },
  {
    slug: "photo-restoration",
    title: "Photo Restoration Brief",
    category: "image-tools",
    description: "Create a clear restoration brief for damaged, faded, or scratched photos before requesting service help.",
    shortDescription: "Prepare a restoration brief.",
    popularity: 60,
    inputLabel: "Photo condition notes",
    outputLabel: "Restoration brief",
    placeholder: "Old family portrait, faded colors, scratches across top right...",
    exampleInput: "Old family portrait, faded colors, scratches across top right, needs print-ready result.",
    trustNote: "The tool prepares a service brief; actual restoration quality depends on the provided image.",
    updatedAt: "2026-05-17",
    keywords: ["photo restoration", "restore old photo"],
    related: ["photo-restoration-service", "background-remover", "image-upscaler"],
    faqs: commonToolFaq("Photo Restoration Brief")
  },
  {
    slug: "background-remover",
    title: "Background Removal Brief",
    category: "image-tools",
    description: "Prepare precise instructions for product, portrait, or catalog background removal.",
    shortDescription: "Create a background removal brief.",
    popularity: 75,
    inputLabel: "Image brief",
    outputLabel: "Removal instructions",
    placeholder: "Product photo on gray table, keep natural shadow...",
    exampleInput: "Product photo on gray table, keep natural shadow, export transparent PNG and white background JPEG.",
    trustNote: "This first release creates reliable service instructions while upload-based automation is prepared.",
    updatedAt: "2026-05-17",
    keywords: ["background remover", "remove image background"],
    related: ["photo-restoration", "image-upscaler", "logo-creator"],
    faqs: commonToolFaq("Background Removal Brief")
  },
  {
    slug: "image-upscaler",
    title: "Image Upscale Brief",
    category: "image-tools",
    description: "Generate a production brief for enlarging images while preserving details and expected output size.",
    shortDescription: "Prepare an image upscale brief.",
    popularity: 58,
    inputLabel: "Upscale requirements",
    outputLabel: "Upscale brief",
    placeholder: "Small product image, need 2x, clean edges, marketplace-ready...",
    exampleInput: "Small product image, need 2x, clean edges, marketplace-ready 2000px square.",
    trustNote: "The brief clarifies quality goals before manual or automated image processing.",
    updatedAt: "2026-05-17",
    keywords: ["image upscaler", "upscale image"],
    related: ["background-remover", "photo-restoration", "logo-creator"],
    faqs: commonToolFaq("Image Upscale Brief")
  },
  {
    slug: "meta-tag-generator",
    title: "Meta Tag Generator",
    category: "marketing-tools",
    description: "Generate SEO title, description, OpenGraph, and Twitter card tags.",
    shortDescription: "Generate metadata tags.",
    popularity: 82,
    inputLabel: "Page details",
    outputLabel: "Meta tags",
    placeholder: "Title: JSON Formatter\nDescription: Format and validate JSON\nURL: https://example.com/json",
    exampleInput: "Title: ToolForge\nDescription: Fast online tools for dependable work\nURL: https://toolforge.example",
    trustNote: "Generated tags follow common SEO length guidance but should be reviewed for final positioning.",
    updatedAt: "2026-05-20",
    keywords: ["meta tag generator", "seo meta tags"],
    related: ["robots-txt-generator", "sitemap-generator", "slug-generator"],
    faqs: commonToolFaq("Meta Tag Generator")
  },
  {
    slug: "email-signature-generator",
    title: "Email Signature Generator",
    category: "marketing-tools",
    description: "Build a clean HTML email signature from business contact details.",
    shortDescription: "Create HTML email signatures.",
    popularity: 77,
    inputLabel: "Contact details",
    outputLabel: "HTML signature",
    placeholder: "Name: Alex Morgan\nRole: Founder\nCompany: Forge Studio\nEmail: alex@example.com",
    exampleInput: "Name: Alex Morgan\nRole: Founder\nCompany: Forge Studio\nEmail: alex@example.com\nWebsite: example.com",
    trustNote: "HTML output uses email-safe table markup and should be tested in your email client.",
    updatedAt: "2026-05-20",
    keywords: ["email signature generator", "html email signature"],
    related: ["email-signature-design", "email-template-development", "logo-creator"],
    faqs: commonToolFaq("Email Signature Generator")
  },
  {
    slug: "robots-txt-generator",
    title: "Robots.txt Generator",
    category: "marketing-tools",
    description: "Create a robots.txt file with sitemap, allow, and disallow rules.",
    shortDescription: "Generate robots.txt files.",
    popularity: 70,
    inputLabel: "Website rules",
    outputLabel: "robots.txt",
    placeholder: "URL: https://example.com\nDisallow: /admin\nSitemap: /sitemap.xml",
    exampleInput: "URL: https://toolforge.example\nDisallow: /admin\nSitemap: /sitemap.xml",
    trustNote: "Rules are generated as text; test important crawl directives before deployment.",
    updatedAt: "2026-05-19",
    keywords: ["robots txt generator", "robots.txt"],
    related: ["sitemap-generator", "meta-tag-generator", "utm-builder"],
    faqs: commonToolFaq("Robots.txt Generator")
  },
  {
    slug: "sitemap-generator",
    title: "Sitemap Generator",
    category: "marketing-tools",
    description: "Generate a simple XML sitemap from a list of public URLs.",
    shortDescription: "Create XML sitemaps.",
    popularity: 66,
    inputLabel: "URLs",
    outputLabel: "XML sitemap",
    placeholder: "https://example.com/\nhttps://example.com/tools",
    exampleInput: "https://toolforge.example/\nhttps://toolforge.example/tools\nhttps://toolforge.example/services",
    trustNote: "The generator validates URL shape and outputs a standard XML sitemap structure.",
    updatedAt: "2026-05-19",
    keywords: ["sitemap generator", "xml sitemap"],
    related: ["robots-txt-generator", "meta-tag-generator", "slug-generator"],
    faqs: commonToolFaq("Sitemap Generator")
  },
  {
    slug: "utm-builder",
    title: "UTM Builder",
    category: "marketing-tools",
    description: "Build campaign URLs with source, medium, campaign, term, and content parameters.",
    shortDescription: "Create campaign tracking URLs.",
    popularity: 86,
    inputLabel: "Campaign details",
    outputLabel: "Tracked URL",
    placeholder: "URL: https://example.com\nSource: newsletter\nMedium: email\nCampaign: spring",
    exampleInput: "URL: https://toolforge.example\nSource: newsletter\nMedium: email\nCampaign: launch",
    trustNote: "UTM parameters are URL-encoded and appended without overwriting unrelated query values.",
    updatedAt: "2026-05-21",
    keywords: ["utm builder", "campaign url builder"],
    related: ["url-encode-decode", "meta-tag-generator", "qr-code-generator"],
    faqs: commonToolFaq("UTM Builder")
  },
  {
    slug: "gst-calculator",
    title: "GST Calculator",
    category: "business-tools",
    description: "Calculate GST-inclusive and GST-exclusive amounts with a transparent breakdown.",
    shortDescription: "Calculate GST amounts.",
    popularity: 79,
    inputLabel: "Amount and GST rate",
    outputLabel: "GST breakdown",
    placeholder: "Amount: 1000\nRate: 18",
    exampleInput: "Amount: 1000\nRate: 18",
    trustNote: "Calculations use the provided amount and rate only; consult a professional for tax advice.",
    updatedAt: "2026-05-20",
    keywords: ["gst calculator", "tax calculator"],
    related: ["percentage-calculator", "profit-calculator", "invoice-generator"],
    faqs: commonToolFaq("GST Calculator")
  },
  {
    slug: "emi-calculator",
    title: "EMI Calculator",
    category: "business-tools",
    description: "Estimate monthly loan payments from principal, annual interest rate, and tenure.",
    shortDescription: "Estimate monthly EMI.",
    popularity: 74,
    inputLabel: "Loan details",
    outputLabel: "EMI estimate",
    placeholder: "Principal: 500000\nRate: 10\nMonths: 60",
    exampleInput: "Principal: 500000\nRate: 10\nMonths: 60",
    trustNote: "EMI output is an estimate and may differ from lender schedules, fees, or rounding.",
    updatedAt: "2026-05-20",
    keywords: ["emi calculator", "loan calculator"],
    related: ["percentage-calculator", "profit-calculator", "gst-calculator"],
    faqs: commonToolFaq("EMI Calculator")
  },
  {
    slug: "percentage-calculator",
    title: "Percentage Calculator",
    category: "business-tools",
    description: "Calculate percentages, percentage change, discounts, and markups.",
    shortDescription: "Solve percentage calculations.",
    popularity: 88,
    inputLabel: "Numbers",
    outputLabel: "Percentage results",
    placeholder: "Value: 250\nPercentage: 18",
    exampleInput: "Value: 250\nPercentage: 18",
    trustNote: "Formulas are shown in the result so the calculation can be checked quickly.",
    updatedAt: "2026-05-21",
    keywords: ["percentage calculator", "percent calculator"],
    related: ["gst-calculator", "profit-calculator", "emi-calculator"],
    faqs: commonToolFaq("Percentage Calculator")
  },
  {
    slug: "profit-calculator",
    title: "Profit Calculator",
    category: "business-tools",
    description: "Calculate gross profit, margin, and markup from cost and selling price.",
    shortDescription: "Calculate profit and margin.",
    popularity: 71,
    inputLabel: "Cost and price",
    outputLabel: "Profit breakdown",
    placeholder: "Cost: 120\nPrice: 200",
    exampleInput: "Cost: 120\nPrice: 200",
    trustNote: "The result shows profit, margin, and markup separately to avoid confusing metrics.",
    updatedAt: "2026-05-20",
    keywords: ["profit calculator", "margin calculator"],
    related: ["percentage-calculator", "gst-calculator", "invoice-generator"],
    faqs: commonToolFaq("Profit Calculator")
  },
  {
    slug: "invoice-generator",
    title: "Invoice Generator",
    category: "business-tools",
    description: "Create a clean text invoice draft from client, item, tax, and payment details.",
    shortDescription: "Generate invoice drafts.",
    popularity: 67,
    inputLabel: "Invoice details",
    outputLabel: "Invoice draft",
    placeholder: "Client: Acme Co\nItem: Website landing page\nAmount: 750\nTax: 18",
    exampleInput: "Client: Acme Co\nItem: Website landing page\nAmount: 750\nTax: 18\nDue: 2026-06-30",
    trustNote: "The draft is a convenience document; confirm invoice numbering and tax rules before sending.",
    updatedAt: "2026-05-19",
    keywords: ["invoice generator", "invoice template"],
    related: ["gst-calculator", "profit-calculator", "percentage-calculator"],
    faqs: commonToolFaq("Invoice Generator")
  }
];

export const services: ServiceDefinition[] = [
  {
    slug: "website-development",
    title: "Website Development",
    eyebrow: "Performance-focused websites",
    description: "Launch a fast, SEO-ready website with a clean CMS foundation and measurable lead paths.",
    startingPrice: "Starting at $1,500",
    benefits: ["Conversion-focused pages", "CMS-managed content", "Technical SEO setup", "Analytics-ready launch"],
    process: ["Discovery brief", "Wireframe and copy map", "Design and build", "Launch QA and handoff"],
    faqs: [
      { question: "Can you work with existing branding?", answer: "Yes. We can use current brand assets or define a lean visual system before build." },
      { question: "Will the website be editable?", answer: "Yes. Core pages, menus, SEO fields, and common sections are CMS-ready." }
    ]
  },
  {
    slug: "landing-page-development",
    title: "Landing Page Development",
    eyebrow: "Campaign pages built to convert",
    description: "Create polished landing pages for launches, ads, lead magnets, and service campaigns.",
    startingPrice: "Starting at $650",
    benefits: ["Clear offer structure", "Fast-loading page build", "Lead form integration", "A/B-test ready sections"],
    process: ["Offer review", "Page outline", "Design and build", "Tracking and QA"],
    faqs: [
      { question: "Do you write copy?", answer: "We can refine provided copy or create concise launch copy from your brief." },
      { question: "Can forms connect to my CRM?", answer: "Yes. We can route leads to email, sheets, or a supported CRM workflow." }
    ]
  },
  {
    slug: "email-template-development",
    title: "Email Template Development",
    eyebrow: "Responsive campaign templates",
    description: "Get reliable, email-client friendly HTML templates for newsletters, launches, and transactional flows.",
    startingPrice: "Starting at $350",
    benefits: ["Email-safe HTML", "Mobile-friendly layout", "Brand-consistent design", "Testing guidance"],
    process: ["Template goals", "Content modules", "HTML build", "Client testing notes"],
    faqs: [
      { question: "Which platforms are supported?", answer: "Templates can be prepared for common ESPs including Mailchimp, Klaviyo, Brevo, and custom HTML." },
      { question: "Can you build reusable modules?", answer: "Yes. We can structure reusable rows for headers, offers, CTAs, and footers." }
    ]
  },
  {
    slug: "email-signature-design",
    title: "Email Signature Design",
    eyebrow: "Professional team signatures",
    description: "Create consistent email signatures that look polished and are easy to deploy across the team.",
    startingPrice: "Starting at $120",
    benefits: ["Clean contact hierarchy", "Clickable links", "Brand-safe layout", "Team rollout guidance"],
    process: ["Collect details", "Design options", "HTML production", "Install instructions"],
    faqs: [
      { question: "Can you include social links?", answer: "Yes. We can include social, booking, and disclaimer links." },
      { question: "Will images be hosted?", answer: "Hosted image options are available through Cloudinary or your preferred CDN." }
    ]
  },
  {
    slug: "photo-restoration-service",
    title: "Photo Restoration Service",
    eyebrow: "Careful repair for meaningful images",
    description: "Restore faded, damaged, scratched, or aged photos with a clear review process.",
    startingPrice: "Starting at $40 per photo",
    benefits: ["Scratch and dust cleanup", "Color and contrast recovery", "Print-ready exports", "Human review"],
    process: ["Upload assessment", "Restoration estimate", "Preview delivery", "Final export"],
    faqs: [
      { question: "Can every image be restored?", answer: "Severely damaged images vary. We review quality before confirming scope." },
      { question: "Do you provide print files?", answer: "Yes. Final exports can be prepared for web and print." }
    ]
  },
  {
    slug: "sticker-creation-service",
    title: "Sticker Creation Service",
    eyebrow: "Custom stickers for brands and launches",
    description: "Design sticker sets for product drops, communities, social campaigns, and merchandise.",
    startingPrice: "Starting at $180",
    benefits: ["Custom illustration direction", "Print-ready files", "Transparent PNG exports", "Brand-aligned concepts"],
    process: ["Creative brief", "Concept sketches", "Refined sticker set", "Final export pack"],
    faqs: [
      { question: "Can you match our brand?", answer: "Yes. We use your colors, typography direction, and tone as inputs." },
      { question: "Are files print-ready?", answer: "Yes. Export settings are prepared around your printer's requirements." }
    ]
  },
  {
    slug: "logo-creation-service",
    title: "Logo Creation Service",
    eyebrow: "Lean identity systems",
    description: "Create a practical logo system for new brands, projects, products, and campaigns.",
    startingPrice: "Starting at $450",
    benefits: ["Discovery-led direction", "Primary and secondary marks", "Color guidance", "Launch-ready exports"],
    process: ["Brand brief", "Concept routes", "Refinement", "Export and usage guide"],
    faqs: [
      { question: "Do you handle trademark checks?", answer: "We recommend legal trademark review for final names and marks." },
      { question: "What files are included?", answer: "Typical exports include SVG, PNG, PDF, and transparent variants." }
    ]
  }
];

export const blogPosts: BlogPostDefinition[] = [
  {
    slug: "essential-developer-tools-every-builder-should-use",
    title: "10 Essential Developer Tools Every Builder Should Use",
    excerpt: "A practical toolkit for formatting, validating, encoding, and debugging everyday web work.",
    category: "developer-tools",
    tags: ["developer-tools", "productivity", "quality"],
    publishedAt: "2026-05-15",
    readingTime: "5 min read",
    featured: true,
    author: "ToolForge Editorial",
    body: [
      "The best developer utilities remove small points of friction without adding setup overhead.",
      "Start with formatters and validators for JSON, SQL, HTML, CSS, and JavaScript. They make reviews faster and reduce accidental errors.",
      "Encoding, decoding, and token inspection tools are also useful, but they should be designed with clear privacy notes and safe handling."
    ]
  },
  {
    slug: "improve-website-seo-with-meta-tags",
    title: "How to Improve Website SEO Using Meta Tags",
    excerpt: "A concise guide to titles, descriptions, OpenGraph tags, and indexable page structure.",
    category: "marketing-tools",
    tags: ["seo", "metadata", "marketing"],
    publishedAt: "2026-05-12",
    readingTime: "6 min read",
    featured: false,
    author: "ToolForge Editorial",
    body: [
      "Metadata is not a substitute for useful content, but it helps search engines and social platforms understand a page.",
      "Every important page should have a unique title, focused description, canonical URL, and share image.",
      "For utility pages, add examples, FAQs, and related links so visitors can quickly understand and use the tool."
    ]
  },
  {
    slug: "service-landing-page-checklist",
    title: "A Practical Checklist for Service Landing Pages",
    excerpt: "Use trust signals, process clarity, and a focused lead form to turn visitors into qualified requests.",
    category: "services",
    tags: ["services", "conversion", "landing-pages"],
    publishedAt: "2026-05-10",
    readingTime: "4 min read",
    featured: false,
    author: "ToolForge Editorial",
    body: [
      "A service landing page should quickly answer what is offered, who it is for, and why the provider is credible.",
      "Strong pages include benefits, a simple process, starting price guidance, FAQs, and a low-friction contact form.",
      "Keep forms focused. A clear brief often produces better leads than a long questionnaire."
    ]
  }
];

export const trustBadges = [
  { title: "Privacy first", description: "Tool pages explain how output is generated.", icon: ShieldCheck },
  { title: "Fast results", description: "Core tools are lightweight and responsive.", icon: Sparkles },
  { title: "Useful examples", description: "Every tool starts with a realistic sample.", icon: FileCode2 },
  { title: "Service-ready", description: "Lead paths turn demand into revenue.", icon: Globe2 }
];

export const footerColumns = [
  {
    title: "Tools",
    links: [
      { label: "All Tools", href: "/tools" },
      { label: "Developer Tools", href: "/tools?category=developer-tools" },
      { label: "Text Tools", href: "/tools?category=text-tools" },
      { label: "Marketing Tools", href: "/tools?category=marketing-tools" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
      { label: "Blog", href: "/blog" }
    ]
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Cookie Policy", href: "/cookie-policy" }
    ]
  }
];

export const toolIconMap = {
  Braces,
  Calculator,
  FileText,
  Link2,
  Mail,
  Paintbrush,
  QrCode,
  ReceiptText,
  Tags,
  TextCursorInput,
  Wand2
};
