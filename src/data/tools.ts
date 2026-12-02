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
      'Free text repeater online: repeat text 100× or up to 1,000,000 times with custom separators, copy & paste, and WhatsApp export.',
    keywords: ['repeat', 'text repeater online', '100 times', 'emoji', 'whatsapp', 'copy and paste', 'bulk', 'numbering'],
    featured: true,
  },
  {
    id: 'invisible',
    name: 'Invisible Text Generator',
    shortName: 'Invisible Text',
    href: '/invisible-character/',
    category: 'core',
    eyebrow: 'BLANK TEXT',
    description:
      'Invisible text copy and paste for TikTok, Instagram bios, Discord empty names, and WhatsApp—plus an invisible text box & X-ray inspector.',
    keywords: ['invisible text', 'blank', 'empty', 'tiktok', 'instagram', 'discord', 'u+3164', 'braille', 'invisible text box'],
    featured: true,
  },
  {
    id: 'counter',
    name: 'Word & Character Counter',
    shortName: 'Counter',
    href: '/counter/',
    category: 'core',
    eyebrow: 'METRICS',
    description:
      'Free word counter online and Twitter character counter with Google Docs-style metrics, graphemes, reading time, and LLM tokens.',
    keywords: ['word counter online', 'free word counter', 'character counter', 'twitter character counter', 'google docs', 'tokens', 'seo'],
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
    name: 'Zalgo Text Generator',
    shortName: 'Zalgo / Glitch',
    href: '/glitch-text/',
    category: 'styling',
    eyebrow: 'COMBINING',
    description:
      'Zalgo text generator with adjustable combining marks above, through, and below text—or unglitch and clean text in one click.',
    keywords: ['zalgo text generator', 'zalgo', 'glitch', 'cursed', 'combining marks', 'unglitch', 'clean'],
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
  { label: 'Zalgo / Glitch', href: '/glitch-text/' },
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
      { label: 'Sitemap', href: '/sitemap.xml' },
    ],
  },
];
