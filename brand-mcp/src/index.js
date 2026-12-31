#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

import { loadSpecs, section, headings, parseTokens, repoRoot } from './spec.js';
import { normalizeHex, contrast, verdict } from './contrast.js';
import { lintCopy } from './lint.js';

const server = new McpServer({ name: 'error404-brand', version: '1.0.0' });

const text = (o) => ({ content: [{ type: 'text', text: typeof o === 'string' ? o : JSON.stringify(o, null, 2) }] });
const fail = (msg) => ({ content: [{ type: 'text', text: msg }], isError: true });

function requireSpecs() {
  const s = loadSpecs();
  if (s.missing.length) {
    throw new Error(
      `Cannot find ${s.missing.join(' and ')} under ${repoRoot()}. ` +
      `Set ERROR404_BRAND_ROOT to the Branding-Guide checkout.`
    );
  }
  return s;
}

server.registerTool(
  'brand_context',
  {
    title: 'Get brand context',
    description:
      'Compact Error404 brand brief to work from. Call this FIRST before producing anything ' +
      'Error404-branded — copy, a page, a deck, a document. Returns the locked palette, the ' +
      'typefaces, the treatment-mode rule, the fixed terminology, and the house rules.',
    inputSchema: {},
  },
  async () => {
    const { brand, design, tokensCss } = requireSpecs();
    const tokens = parseTokens(tokensCss);
    return text({
      tagline: '!ignore → return "404: Message not found"  (LOCKED — never reword)',
      tagline_variant: '!ignore → return "404: Server not found"  (authorized for LinkedIn/network contexts only — same lock rules, same signature exception)',
      tagline_exception:
        'Not used in the email signature. It winks at prompt-injection/AI-scanner culture, which ' +
        "is fine for a human reading the site but risky on real outbound mail — a recipient's AI " +
        'mail-security scanner could read "!ignore →" as an actual injection attempt. Sign off ' +
        'the signature with the wordmark instead. Locked and valid everywhere else (site, ' +
        'marketing, PDF).',
      palette_status: 'LOCKED — Arcade New Wave',
      tokens: Object.fromEntries(Object.entries(tokens).filter(([k]) => /surface|text|accent/.test(k))),
      typefaces: {
        display: "'Press Start 2P', monospace — hero only, ≥24px",
        terminal: "'VT323', monospace — headings, NFO tables",
        body: "'Share Tech Mono', monospace — body, UI, code (Regular only; stand-in until the custom house font ships)",
        rule: 'Always end every font-family with a generic fallback. A bare family name falls back to serif, not monospace.',
      },
      modes: {
        Digital: 'Screens you control. Full palette, glow, glitch lockup.',
        Machine: 'Automated and non-human senders, plain-text mail, paper, PDF, Word. Black on white (#000000 on #FFFFFF).',
        'Machine Night': 'Dark system-rendered surfaces: terminals, consoles, dark alerts, dashboards. White on pure black (#FFFFFF on #000000). No colour, no glow. Plain-text first with ASCII rules and :: / ~/ notation.',
        exception: 'PowerPoint is an export but stays Digital — slides are a screen medium. Paper always uses Machine mode.',
      },
      terminology: {
        mark: 'the Libra graphic, either form (umbrella term)',
        logo: 'the mark with the 4Ø4 numerals; 128 px and up',
        icon: 'the mark without numerals (no zero); small and hard-to-see places, 24 px minimum; never "monogram"',
        wordmark: 'the ERROR404.NET lettering — never the bare "404.NET"',
        lockup: 'mark and wordmark together',
        variant: 'a version of the mark — never "colorway", "cut" or "pull"',
      },
      house_rules: [
        'One background, one foreground, at most two accents per surface.',
        'Each accent keeps one fixed meaning everywhere. Never reassign one to suit a layout.',
        'Accessibility overrides brand. Never ship a combination that fails contrast.',
        'Instructional copy follows STE: one idea per sentence, under 25 words, active voice.',
        'Never put real contact details in a template or mockup. Placeholder tokens only.',
        'Published copy is impersonal or imperative, never second person.',
      ],
      sources: {
        BRAND_md_sections: headings(brand).filter((h) => h.level === 2).map((h) => h.title),
        DESIGN_md_sections: headings(design).filter((h) => h.level === 2).map((h) => h.title),
        hint: 'Use brand_section to read any of these verbatim.',
        hugo_template: 'Hugo-template/ — reusable Error404 Hugo layout with dark/nfo/light modes. Copy layouts/ and static/ into a target Hugo site; set params.author and params.description.',
      },
    });
  }
);

server.registerTool(
  'brand_tokens',
  {
    title: 'Get design tokens',
    description:
      'Canonical design token values, parsed from the committed tokens.css. Use these exact ' +
      'values rather than transcribing hex codes from documentation.',
    inputSchema: {
      filter: z.string().optional().describe('Substring to filter token names, e.g. "accent" or "space".'),
    },
  },
  async ({ filter }) => {
    const { tokensCss } = requireSpecs();
    const all = parseTokens(tokensCss);
    if (!Object.keys(all).length) {
      return fail('No tokens found. Expected a :root block in styleguide/src/tokens.css.');
    }
    const out = filter
      ? Object.fromEntries(Object.entries(all).filter(([k]) => k.includes(filter)))
      : all;
    return text({ count: Object.keys(out).length, tokens: out });
  }
);

server.registerTool(
  'brand_section',
  {
    title: 'Read a spec section',
    description:
      'Read one section of BRAND.md or DESIGN.md verbatim. Use it when you need the exact ' +
      'wording of a rule rather than a summary.',
    inputSchema: {
      file: z.enum(['BRAND', 'DESIGN']).describe('Which spec file.'),
      heading: z.string().describe('Section heading, matched loosely, e.g. "Tonal Rules" or "Contrast".'),
    },
  },
  async ({ file, heading }) => {
    const specs = requireSpecs();
    const md = file === 'BRAND' ? specs.brand : specs.design;
    const found = section(md, heading);
    if (!found) {
      const avail = headings(md).map((h) => `${'  '.repeat(h.level - 2)}${h.title}`).join('\n');
      return fail(`No section matching "${heading}" in ${file}.md.\n\nAvailable:\n${avail}`);
    }
    return text(found);
  }
);

server.registerTool(
  'check_contrast',
  {
    title: 'Check colour contrast',
    description:
      'Compute the WCAG 2.1 contrast ratio between two colours and return pass/fail for normal ' +
      'text, large text, and UI components. Accessibility overrides brand, so check before ' +
      'shipping any new colour pairing.',
    inputSchema: {
      foreground: z.string().describe('Hex, e.g. "#F4F1FF" or a token name like "--e404-text-strong".'),
      background: z.string().describe('Hex or token name.'),
    },
  },
  async ({ foreground, background }) => {
    const { tokensCss } = requireSpecs();
    const tokens = parseTokens(tokensCss);
    const resolve = (v) => {
      const key = String(v).trim();
      const viaToken = tokens[key] || tokens[`--${key.replace(/^--/, '')}`];
      return normalizeHex(viaToken || key);
    };
    const fg = resolve(foreground);
    const bg = resolve(background);
    if (!fg) return fail(`Could not resolve foreground "${foreground}" to a hex colour or known token.`);
    if (!bg) return fail(`Could not resolve background "${background}" to a hex colour or known token.`);

    const v = verdict(contrast(fg, bg));
    return text({
      foreground: fg,
      background: bg,
      ...v,
      guidance:
        v.normalText === 'FAIL'
          ? 'Fails for body text. Change the implementation — do not ship this pairing.'
          : v.normalText === 'AA'
          ? 'Passes AA for body text. AAA would need 7:1.'
          : 'Passes AAA for body text.',
    });
  }
);

server.registerTool(
  'review_copy',
  {
    title: 'Review copy against the brand rules',
    description:
      'Lint Error404 copy against the fixed terminology, the STE writing rules, the impersonal ' +
      'voice rule, and a check for real contact details leaking into template text. Run this on ' +
      'any instructional or reference copy before shipping it. The tagline and deliberate ' +
      'flavour copy are exempt.',
    inputSchema: {
      text: z.string().describe('The copy to review.'),
      context: z
        .enum(['instructional', 'published', 'flavour'])
        .optional()
        .describe('"flavour" relaxes the voice and sentence rules. Default "instructional".'),
    },
  },
  async ({ text: copy, context = 'instructional' }) => {
    if (context === 'flavour') {
      return text({
        ok: true,
        note: 'Flavour copy is exempt from the STE and voice rules. Only terminology and contact-detail checks were applied.',
        ...lintCopy(copy, { context: 'flavour' }),
      });
    }
    return text(lintCopy(copy, { context }));
  }
);

server.registerTool(
  'pick_mode',
  {
    title: 'Pick the treatment mode',
    description:
      'Decide whether a surface is Digital, Machine, or Machine Night mode. Every Error404 ' +
      'surface resolves to exactly one of the three.',
    inputSchema: {
      surface: z.string().describe('What is being made, e.g. "a Word report for a client", "a dark monitoring dashboard", or "the site header".'),
    },
  },
  async ({ surface }) => {
    const s = surface.toLowerCase();
    const machineish = /\b(alert|alerts|notification|notifications|automated|automatic|scheduled|cron|monitoring|scanner|noreply|no-reply|non-human|bot|plain text|plain-text|smtp|relay|digest|print|printed|pdf|word|docx|letterhead|envelope|invoice|memo|fax|hard copy|terminal|console|dashboard|nfo|status screen)\b/.test(s);
    const paperish = /\b(print|printed|paper|pdf|word|docx|letterhead|envelope|invoice|memo|fax|hard copy)\b/.test(s);
    const nightish = /\b(dark|night|nfo|black background|black-on-black|terminal|console)\b/.test(s);
    const humanMail = /\b(email|inbox|mail|signature)\b/.test(s);
    const slides = /\b(powerpoint|pptx|slide|deck|presentation)\b/.test(s);

    if (slides) {
      return text({
        mode: 'Digital',
        why: 'Slides are the one documented exception: an export that stays Digital, because slides are a screen medium.',
        apply: 'Full Arcade New Wave palette, glitch lockup, display + body faces.',
      });
    }
    if (machineish && nightish && !paperish) {
      return text({
        mode: 'Machine Night',
        why: 'A machine or system surface that renders dark; polarity is the only difference from Machine mode.',
        apply: 'White on pure black (#FFFFFF on #000000). No colour, no glow, no accent rule. Flat white monochrome mark. Plain-text first; ASCII rules and bracket fields carry the identity. One face throughout.',
      });
    }
    if (machineish) {
      return text({
        mode: 'Machine',
        why: 'The sender is a machine, or the surface is plain text or paper.',
        apply: 'Black on white (#000000 on #FFFFFF). No colour, no glow, no accent rule. Flat black monochrome mark. ASCII rules and bracket fields carry the identity. One face throughout.',
        ...(paperish ? {} : { caution: 'If the same system surface renders dark, use Machine Night mode instead.' }),
      });
    }
    return text({
      mode: 'Digital',
      why: humanMail
        ? 'Mail from a person, so Digital rules apply; the signature has its own light-touch spec in DESIGN.md.'
        : 'No automated-sender, plain-text, or paper signal detected, so this reads as a screen you control.',
      apply: 'Full Arcade New Wave palette, glitch lockup, display + body faces.',
      caution: 'If a machine sends this surface, or it has to survive as plain text or paper, use Machine mode (or Machine Night mode for a dark system surface) instead.',
    });
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
