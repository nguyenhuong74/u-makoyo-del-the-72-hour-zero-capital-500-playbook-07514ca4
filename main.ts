import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY_FILE = "entry.txt";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const HEADER =
  "72-HOUR $500 PLAYBOOK for a solo dev: $0 upfront, AI assistant, paid on completion.";
const FOOTER =
  "H48-72: deliver, collect via PayPal. $150+$100+$100+$150=$500.";

const STEPS = [
  "1) H0-6 Upwork: landing page in 24h. Buyer: Shopify seller with no landing page. 1 page, copy, buy button. $150. 'Hi [name], I build a landing page for [product] in 24h, $150, pay after you approve it.'",
  "2) H6-12 Fiverr: fix broken mobile checkout in 24h. Buyer: Etsy seller losing mobile sales. Fixed checkout + test video. $100. 'Your mobile checkout drops buyers - I fix it in 24h for $100, pay on delivery.'",
  "3) H12-24 X DMs to 20 SaaS founders: 3 onboarding emails in 24h. Buyer: SaaS founder, trials never finish setup. 3 rewritten emails. $100. 'Trial users stall at setup. 3 onboarding emails rewritten in 24h, $100, pay on delivery.'",
  "4) H24-48 Reddit r/forhire + Contra: Notion CRM in 24h. Buyer: realtor tracking leads in spreadsheets. Notion CRM with pipelines. $150. 'Drowning in lead spreadsheets? Notion CRM in 24h, $150 on delivery.'",
];

function buildPlaybook(): string {
  return [HEADER, ...STEPS, FOOTER].join("\n");
}

const PLAYBOOK = buildPlaybook();

function validate(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`playbook must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${length}`);
  }
  if (!text.trim()) throw new Error("playbook must not be only whitespace");
}

validate(PLAYBOOK);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, ENTRY_FILE), PLAYBOOK, "utf8");
