import QRCode from "qrcode";
import { format as formatSql } from "sql-formatter";
import { slugify } from "@/lib/utils";

export type ToolResult = {
  output: string;
  secondaryOutput?: string;
  error?: string;
  mimeType?: "text/plain" | "text/html" | "image/svg+xml" | "image/png";
};

type ToolEngine = (input: string) => Promise<ToolResult> | ToolResult;

function required(input: string) {
  if (!input.trim()) {
    return { output: "", error: "Add input to generate a reliable result." };
  }
  return null;
}

function parseKeyValues(input: string) {
  return input.split(/\n+/).reduce<Record<string, string>>((acc, line) => {
    const [key, ...rest] = line.split(":");
    if (key && rest.length) acc[key.trim().toLowerCase()] = rest.join(":").trim();
    return acc;
  }, {});
}

function beautifyMarkup(input: string) {
  const tokens = input
    .replace(/>\s+</g, "><")
    .replace(/</g, "\n<")
    .replace(/>/g, ">\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  let indent = 0;
  return tokens
    .map((line) => {
      if (/^<\//.test(line)) indent = Math.max(indent - 1, 0);
      const output = `${"  ".repeat(indent)}${line}`;
      if (/^<[^!?/][^>]*[^/]?>$/.test(line) && !/^<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)\b/i.test(line)) {
        indent += 1;
      }
      return output;
    })
    .join("\n");
}

function beautifyCss(input: string) {
  return input
    .replace(/\s*{\s*/g, " {\n  ")
    .replace(/;\s*/g, ";\n  ")
    .replace(/\s*}\s*/g, "\n}\n\n")
    .replace(/,\s*/g, ",\n")
    .replace(/\n\s*\n\s*\n/g, "\n\n")
    .trim();
}

function beautifyJavaScript(input: string) {
  let indent = 0;
  return input
    .replace(/([{};])/g, "$1\n")
    .replace(/\n+/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (line.startsWith("}")) indent = Math.max(indent - 1, 0);
      const output = `${"  ".repeat(indent)}${line}`;
      if (line.endsWith("{")) indent += 1;
      return output;
    })
    .join("\n");
}

function decodeJwtPart(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  return JSON.parse(decodeURIComponent(escape(atob(padded)))) as unknown;
}

function inferType(value: unknown): string {
  if (Array.isArray(value)) {
    if (!value.length) return "unknown[]";
    return `${inferType(value[0])}[]`;
  }
  if (value === null) return "null";
  if (typeof value === "object") return "GeneratedType";
  return typeof value;
}

function jsonToTypescript(input: string) {
  const parsed = JSON.parse(input) as Record<string, unknown>;
  if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") {
    throw new Error("Use a JSON object as the root value to generate an interface.");
  }
  const fields = Object.entries(parsed)
    .map(([key, value]) => `  ${/^[a-zA-Z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)}: ${inferType(value)};`)
    .join("\n");
  return `export interface GeneratedType {\n${fields}\n}`;
}

function textStats(input: string) {
  const characters = input.length;
  const charactersNoSpaces = input.replace(/\s/g, "").length;
  const words = input.trim() ? input.trim().split(/\s+/).length : 0;
  const sentences = (input.match(/[.!?]+/g) ?? []).length;
  const paragraphs = input.split(/\n\s*\n/).filter((item) => item.trim()).length;
  const readingTime = Math.max(1, Math.ceil(words / 220));
  return { characters, charactersNoSpaces, words, sentences, paragraphs, readingTime };
}

function randomInt(max: number) {
  const array = new Uint32Array(1);
  globalThis.crypto.getRandomValues(array);
  return array[0] % max;
}

function generatePassword(length: number) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*()-_=+";
  return Array.from({ length }, () => chars[randomInt(chars.length)]).join("");
}

function generatedUuid() {
  if (globalThis.crypto.randomUUID) return globalThis.crypto.randomUUID();
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function money(value: number) {
  return new Intl.NumberFormat("en", { maximumFractionDigits: 2, minimumFractionDigits: 2 }).format(value);
}

function simpleSvg(title: string, subtitle: string, gradientA = "#4f46e5", gradientB = "#0ea5e9") {
  const safeTitle = title.replace(/[<>&]/g, "");
  const safeSubtitle = subtitle.replace(/[<>&]/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
  <defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="${gradientA}"/><stop offset="1" stop-color="${gradientB}"/></linearGradient></defs>
  <rect width="960" height="540" rx="52" fill="url(#g)"/>
  <circle cx="780" cy="100" r="130" fill="#ffffff" opacity=".14"/>
  <circle cx="170" cy="430" r="170" fill="#ffffff" opacity=".12"/>
  <text x="80" y="260" font-family="Inter, Arial, sans-serif" font-size="76" font-weight="800" fill="#fff">${safeTitle}</text>
  <text x="84" y="326" font-family="Inter, Arial, sans-serif" font-size="28" fill="#eef2ff">${safeSubtitle}</text>
</svg>`;
}

export const toolEngines: Record<string, ToolEngine> = {
  "json-formatter": (input) => {
    const missing = required(input);
    if (missing) return missing;
    try {
      return { output: JSON.stringify(JSON.parse(input), null, 2), mimeType: "text/plain" };
    } catch (error) {
      return { output: "", error: error instanceof Error ? error.message : "Invalid JSON input." };
    }
  },
  "html-beautifier": (input) => {
    const missing = required(input);
    if (missing) return missing;
    return { output: beautifyMarkup(input) };
  },
  "css-beautifier": (input) => {
    const missing = required(input);
    if (missing) return missing;
    return { output: beautifyCss(input) };
  },
  "javascript-beautifier": (input) => {
    const missing = required(input);
    if (missing) return missing;
    return { output: beautifyJavaScript(input) };
  },
  "sql-formatter": (input) => {
    const missing = required(input);
    if (missing) return missing;
    try {
      return { output: formatSql(input, { language: "postgresql", keywordCase: "upper" }) };
    } catch (error) {
      return { output: "", error: error instanceof Error ? error.message : "Unable to format SQL." };
    }
  },
  "base64-encode-decode": (input) => {
    const missing = required(input);
    if (missing) return missing;
    let decoded = "";
    try {
      decoded = decodeURIComponent(escape(atob(input.trim())));
    } catch {
      decoded = "Input is not valid Base64 for decoding.";
    }
    return {
      output: `Encoded:\n${btoa(unescape(encodeURIComponent(input)))}\n\nDecoded:\n${decoded}`
    };
  },
  "url-encode-decode": (input) => {
    const missing = required(input);
    if (missing) return missing;
    let decoded = "";
    try {
      decoded = decodeURIComponent(input);
    } catch {
      decoded = "Input cannot be decoded as a URL component.";
    }
    return { output: `Encoded:\n${encodeURIComponent(input)}\n\nDecoded:\n${decoded}` };
  },
  "jwt-decoder": (input) => {
    const missing = required(input);
    if (missing) return missing;
    try {
      const [header, payload] = input.trim().split(".");
      if (!header || !payload) throw new Error("A JWT must include header, payload, and signature sections.");
      return {
        output: `Header:\n${JSON.stringify(decodeJwtPart(header), null, 2)}\n\nPayload:\n${JSON.stringify(decodeJwtPart(payload), null, 2)}\n\nSignature present: ${Boolean(input.trim().split(".")[2])}`
      };
    } catch (error) {
      return { output: "", error: error instanceof Error ? error.message : "Unable to decode JWT." };
    }
  },
  "regex-tester": (input) => {
    const missing = required(input);
    if (missing) return missing;
    try {
      const [patternLine, ...textLines] = input.split("\n");
      const match = patternLine.match(/^\/(.+)\/([gimsuy]*)$/);
      if (!match) throw new Error("Start with a pattern like /tool\\w+/gi, then add text on the next line.");
      const regex = new RegExp(match[1], match[2].includes("g") ? match[2] : `${match[2]}g`);
      const text = textLines.join("\n");
      const matches = [...text.matchAll(regex)];
      return {
        output: matches.length
          ? matches.map((item, index) => `${index + 1}. "${item[0]}" at index ${item.index}`).join("\n")
          : "No matches found."
      };
    } catch (error) {
      return { output: "", error: error instanceof Error ? error.message : "Invalid regular expression." };
    }
  },
  "json-to-typescript": (input) => {
    const missing = required(input);
    if (missing) return missing;
    try {
      return { output: jsonToTypescript(input) };
    } catch (error) {
      return { output: "", error: error instanceof Error ? error.message : "Unable to infer TypeScript." };
    }
  },
  "case-converter": (input) => {
    const words = input.trim().split(/[\s_-]+/).filter(Boolean);
    const title = words.map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1).toLowerCase()}`).join(" ");
    const camel = words.map((word, index) => (index === 0 ? word.toLowerCase() : `${word.charAt(0).toUpperCase()}${word.slice(1).toLowerCase()}`)).join("");
    return {
      output: `Uppercase: ${input.toUpperCase()}\nLowercase: ${input.toLowerCase()}\nTitle Case: ${title}\nSentence case: ${input.charAt(0).toUpperCase()}${input.slice(1).toLowerCase()}\nCamel case: ${camel}\nKebab case: ${slugify(input)}`
    };
  },
  "character-counter": (input) => {
    const stats = textStats(input);
    return {
      output: `Characters: ${stats.characters}\nCharacters without spaces: ${stats.charactersNoSpaces}\nWords: ${stats.words}\nSentences: ${stats.sentences}\nParagraphs: ${stats.paragraphs}\nEstimated reading time: ${stats.readingTime} minute(s)`
    };
  },
  "word-counter": (input) => {
    const words = input.toLowerCase().match(/[a-z0-9']+/g) ?? [];
    const density = Object.entries(
      words.reduce<Record<string, number>>((acc, word) => {
        acc[word] = (acc[word] ?? 0) + 1;
        return acc;
      }, {})
    )
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([word, count]) => `${word}: ${count}`)
      .join("\n");
    return { output: `Words: ${words.length}\nUnique words: ${new Set(words).size}\n\nTop terms:\n${density || "No words found."}` };
  },
  "duplicate-line-remover": (input) => {
    const seen = new Set<string>();
    const lines = input.split("\n").filter((line) => {
      if (seen.has(line)) return false;
      seen.add(line);
      return true;
    });
    return { output: lines.join("\n") };
  },
  "text-compare": (input) => {
    const [before = "", after = ""] = input.split(/\n---\n/);
    const beforeLines = new Set(before.split("\n"));
    const afterLines = new Set(after.split("\n"));
    const added = [...afterLines].filter((line) => !beforeLines.has(line));
    const removed = [...beforeLines].filter((line) => !afterLines.has(line));
    return {
      output: `Unchanged lines: ${[...afterLines].filter((line) => beforeLines.has(line)).length}\nAdded lines:\n${added.join("\n") || "None"}\n\nRemoved lines:\n${removed.join("\n") || "None"}`
    };
  },
  "slug-generator": (input) => ({ output: slugify(input) }),
  "password-generator": (input) => {
    const length = Math.min(Math.max(Number(input.match(/\d+/)?.[0] ?? 20), 12), 64);
    return { output: Array.from({ length: 5 }, () => generatePassword(length)).join("\n") };
  },
  "uuid-generator": (input) => {
    const count = Math.min(Math.max(Number(input.match(/\d+/)?.[0] ?? 5), 1), 50);
    return { output: Array.from({ length: count }, () => generatedUuid()).join("\n") };
  },
  "qr-code-generator": async (input) => {
    const missing = required(input);
    if (missing) return missing;
    const dataUrl = await QRCode.toDataURL(input.trim(), { margin: 2, width: 512, errorCorrectionLevel: "M" });
    return { output: dataUrl, secondaryOutput: "Copy or download the generated data URL.", mimeType: "image/png" };
  },
  "logo-creator": (input) => {
    const values = parseKeyValues(input);
    const brand = values.brand ?? input.split("\n")[0] ?? "Brand";
    const style = values.style ?? "Premium minimal mark";
    return { output: simpleSvg(brand.slice(0, 28), style.slice(0, 54)), mimeType: "image/svg+xml" };
  },
  "sticker-creator": (input) => ({
    output: simpleSvg((input.trim() || "Launch Ready").slice(0, 24), "Sticker concept", "#ec4899", "#f97316"),
    mimeType: "image/svg+xml"
  }),
  "photo-restoration": (input) => ({
    output: `Photo restoration brief\n\nCondition: ${input.trim() || "Not provided"}\nPriority fixes:\n- Remove dust, scratches, and stains carefully.\n- Restore contrast and natural color without over-sharpening.\n- Preserve faces, texture, and original composition.\nDeliverables:\n- Web JPG\n- Print-ready PNG or TIFF\n- Before/after preview`
  }),
  "background-remover": (input) => ({
    output: `Background removal brief\n\nImage notes: ${input.trim() || "Not provided"}\nRequirements:\n- Keep subject edges natural.\n- Preserve realistic shadow when requested.\n- Export transparent PNG and white-background preview.\n- Flag hair, glass, or reflective areas for manual review.`
  }),
  "image-upscaler": (input) => ({
    output: `Image upscale brief\n\nRequirements: ${input.trim() || "Not provided"}\nQuality checklist:\n- Target size and aspect ratio confirmed.\n- Preserve important texture and text legibility.\n- Avoid plastic skin or over-smoothed product edges.\n- Export web and print variants when needed.`
  }),
  "meta-tag-generator": (input) => {
    const values = parseKeyValues(input);
    const title = values.title ?? "Page title";
    const description = values.description ?? "Page description";
    const url = values.url ?? "https://example.com";
    return {
      output: `<title>${title}</title>\n<meta name="description" content="${description}" />\n<link rel="canonical" href="${url}" />\n<meta property="og:title" content="${title}" />\n<meta property="og:description" content="${description}" />\n<meta property="og:url" content="${url}" />\n<meta name="twitter:card" content="summary_large_image" />`
    };
  },
  "email-signature-generator": (input) => {
    const values = parseKeyValues(input);
    const name = values.name ?? "Your Name";
    const role = values.role ?? "Role";
    const company = values.company ?? "Company";
    const email = values.email ?? "hello@example.com";
    const website = values.website ?? "example.com";
    return {
      output: `<table cellpadding="0" cellspacing="0" style="font-family:Arial,sans-serif;color:#0f172a"><tr><td style="padding-right:14px;font-weight:700;font-size:16px">${name}</td><td style="border-left:1px solid #cbd5e1;padding-left:14px"><div>${role}, ${company}</div><a href="mailto:${email}">${email}</a><br/><a href="https://${website.replace(/^https?:\/\//, "")}">${website}</a></td></tr></table>`,
      mimeType: "text/html"
    };
  },
  "robots-txt-generator": (input) => {
    const values = parseKeyValues(input);
    const url = values.url ?? "https://example.com";
    const disallow = values.disallow ?? "/admin";
    const sitemap = values.sitemap?.startsWith("http") ? values.sitemap : `${url.replace(/\/$/, "")}${values.sitemap ?? "/sitemap.xml"}`;
    return { output: `User-agent: *\nAllow: /\nDisallow: ${disallow}\n\nSitemap: ${sitemap}` };
  },
  "sitemap-generator": (input) => {
    const urls = input.split(/\s+/).filter((url) => /^https?:\/\//.test(url));
    if (!urls.length) return { output: "", error: "Add at least one absolute URL beginning with http or https." };
    return {
      output: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((url) => `  <url><loc>${url}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`)
        .join("\n")}\n</urlset>`
    };
  },
  "utm-builder": (input) => {
    const values = parseKeyValues(input);
    try {
      const url = new URL(values.url ?? input.trim());
      if (values.source) url.searchParams.set("utm_source", values.source);
      if (values.medium) url.searchParams.set("utm_medium", values.medium);
      if (values.campaign) url.searchParams.set("utm_campaign", values.campaign);
      if (values.term) url.searchParams.set("utm_term", values.term);
      if (values.content) url.searchParams.set("utm_content", values.content);
      return { output: url.toString() };
    } catch {
      return { output: "", error: "Add a valid URL and campaign fields." };
    }
  },
  "gst-calculator": (input) => {
    const values = parseKeyValues(input);
    const amount = Number(values.amount ?? input.match(/\d+(\.\d+)?/)?.[0] ?? 0);
    const rate = Number(values.rate ?? 18);
    const gst = amount * (rate / 100);
    return { output: `Base amount: ${money(amount)}\nGST (${rate}%): ${money(gst)}\nTotal with GST: ${money(amount + gst)}\nAmount before GST if total is inclusive: ${money(amount / (1 + rate / 100))}` };
  },
  "emi-calculator": (input) => {
    const values = parseKeyValues(input);
    const principal = Number(values.principal ?? 0);
    const annualRate = Number(values.rate ?? 0);
    const months = Number(values.months ?? 0);
    if (!principal || !months) return { output: "", error: "Add Principal, Rate, and Months values." };
    const monthlyRate = annualRate / 12 / 100;
    const emi = monthlyRate === 0 ? principal / months : (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
    return { output: `Monthly EMI: ${money(emi)}\nTotal payment: ${money(emi * months)}\nEstimated interest: ${money(emi * months - principal)}` };
  },
  "percentage-calculator": (input) => {
    const values = parseKeyValues(input);
    const value = Number(values.value ?? 0);
    const percentage = Number(values.percentage ?? 0);
    return { output: `${percentage}% of ${value} = ${money(value * (percentage / 100))}\n${value} increased by ${percentage}% = ${money(value * (1 + percentage / 100))}\n${value} decreased by ${percentage}% = ${money(value * (1 - percentage / 100))}` };
  },
  "profit-calculator": (input) => {
    const values = parseKeyValues(input);
    const cost = Number(values.cost ?? 0);
    const price = Number(values.price ?? 0);
    if (!price) return { output: "", error: "Add Cost and Price values." };
    const profit = price - cost;
    return { output: `Profit: ${money(profit)}\nMargin: ${money((profit / price) * 100)}%\nMarkup: ${cost ? money((profit / cost) * 100) : "0.00"}%` };
  },
  "invoice-generator": (input) => {
    const values = parseKeyValues(input);
    const amount = Number(values.amount ?? 0);
    const taxRate = Number(values.tax ?? 0);
    const tax = amount * (taxRate / 100);
    return {
      output: `INVOICE DRAFT\n\nClient: ${values.client ?? "Client name"}\nItem: ${values.item ?? "Service or product"}\nAmount: ${money(amount)}\nTax (${taxRate}%): ${money(tax)}\nTotal: ${money(amount + tax)}\nDue date: ${values.due ?? "Add due date"}\n\nPayment notes: Add payment instructions before sending.`
    };
  }
};
