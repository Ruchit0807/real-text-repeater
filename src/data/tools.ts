export interface ToolDefinition {
  id: string;
  name: string;
  shortName: string;
  href: string;
  category: 'core' | 'styling' | 'workspace';
  eyebrow: string;
  description: string;
  keywords: string[];
  featured?: boolean;
}

export const SITE_META = {
  name: 'Real Text Repeater',
  domain: 'realtextrepeater.com',
  url: 'https://realtextrepeater.com',
  tagline: 'Client-side text repeater, invisible character workbench, and Unicode utilities.',
  email: 'hello@realtextrepeater.com',
} as const;

export const TOOLS: ToolDefinition[] = [
  {
    id: 'repeater',
    name: 'Text Repeater',
    shortName: 'Repeater',
    href: '/',
    category: 'core',
    eyebrow: 'REPEATER',
    description:
      'Repeat text, emojis, and numbered templates up to 1,000,000 times with custom separators and instant export.',
    keywords: ['repeat', 'multiply', 'emoji', 'whatsapp', 'spam', 'bulk', 'lines', 'numbering'],
    featured: true,
  },
  {
    id: 'invisible',
    name: 'Invisible Character',
    shortName: 'Invisible Text',
    href: '/invisible-character/',
    category: 'core',
    eyebrow: 'BLANK TEXT',
    description:
      'Copy blank Unicode characters, generate bulk invisible spaces, fix Instagram line breaks, and inspect hidden characters.',
    keywords: ['blank', 'empty', 'zero width', 'zwsp', 'hangul filler', 'u+3164', 'braille', 'xray'],
    featured: true,
  },
  {
    id: 'counter',
    name: 'Word & Token Counter',
    shortName: 'Counter',
    href: '/counter/',
    category: 'core',
    eyebrow: 'METRICS',
    description:
      'Count words, grapheme clusters, UTF-16 characters, sentences, reading time, LLM tokens, and platform fit.',
    keywords: ['word count', 'character count', 'tokens', 'reading time', 'twitter', 'discord', 'seo'],
    featured: true,
  },
  {
    id: 'case',
    name: 'Case Converter',
    shortName: 'Case Converter',
    href: '/case-converter/',
    category: 'styling',
    eyebrow: 'TRANSFORM',
    description:
      'Switch between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, and kebab-case.',
    keywords: ['uppercase', 'lowercase', 'title case', 'camel', 'snake', 'kebab', 'alternating'],
  },
  {
    id: 'fancy',
    name: 'Fancy & Big/Small Text',
    shortName: 'Fancy Fonts',
    href: '/fancy-text/',
    category: 'styling',
    eyebrow: 'UNICODE',
    description:
      'Convert text into 28+ Unicode styles including Bold, Cursive, Gothic, Small Caps, Superscript, Circled, and Squared.',
    keywords: ['fonts', 'stylish', 'small caps', 'superscript', 'subscript', 'big text', 'fullwidth', 'cursive'],
  },
  {
    id: 'reverse-flip',
    name: 'Reverser & Upside Down',
    shortName: 'Reverse & Flip',
    href: '/reverse-flip/',
    category: 'styling',
    eyebrow: 'ORIENTATION',
    description:
      'Grapheme-safe character/word/line reversal plus 180° upside-down Unicode letter flipping.',
    keywords: ['reverse', 'backwards', 'flip', 'upside down', 'mirror', 'emoji safe'],
  },
  {
    id: 'glitch',
    name: 'Glitch & Zalgo Text',
    shortName: 'Glitch / Zalgo',
    href: '/glitch-text/',
    category: 'styling',
    eyebrow: 'COMBINING',
    description:
      'Add adjustable Zalgo combining marks above, through, and below text—or unglitch and strip combining diacritics cleanly.',
    keywords: ['zalgo', 'glitch', 'cursed', 'combining marks', 'unglitch', 'clean'],
  },
  {
    id: 'notepad',
    name: 'Browser Notepad',
    shortName: 'Notepad',
    href: '/notepad/',
    category: 'workspace',
    eyebrow: 'SCRATCHPAD',
    description:
      'Multi-tab distraction-free notepad with instant local autosave, live counts, and .txt / .md export.',
    keywords: ['notes', 'draft', 'autosave', 'markdown', 'local', 'scratchpad'],
  },
];

export const HEADER_NAV_LINKS = [
  { label: 'Repeater', href: '/' },
  { label: 'Invisible Text', href: '/invisible-character/' },
  { label: 'Counter', href: '/counter/' },
  { label: 'Fancy Fonts', href: '/fancy-text/' },
  { label: 'All Tools', href: '/tools/' },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Core Utilities',
    links: [
      { label: 'Text Repeater', href: '/' },
      { label: 'Invisible Character', href: '/invisible-character/' },
      { label: 'Word & Token Counter', href: '/counter/' },
      { label: 'Browser Notepad', href: '/notepad/' },
    ],
  },
  {
    heading: 'Unicode & Styling',
    links: [
      { label: 'Case Converter', href: '/case-converter/' },
      { label: 'Fancy & Big/Small Text', href: '/fancy-text/' },
      { label: 'Reverser & Upside Down', href: '/reverse-flip/' },
      { label: 'Glitch & Zalgo Text', href: '/glitch-text/' },
    ],
  },
  {
    heading: 'Platform',
    links: [
      { label: 'All Tools Directory', href: '/tools/' },
      { label: 'About Us', href: '/about/' },
      { label: 'Contact Us', href: '/contact/' },
      { label: 'Privacy Policy', href: '/privacy/' },
      { label: 'Terms & Conditions', href: '/terms/' },
      { label: 'Sitemap', href: '/sitemap-index.xml' },
    ],
  },
];
