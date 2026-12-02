export type InvisibleCategory = 'filler' | 'zero-width' | 'space' | 'bidi';

export interface InvisibleCharEntry {
  char: string;
  codePoint: string;
  decimalEntity: string;
  htmlEntity?: string;
  jsEscape: string;
  name: string;
  shortTag: string;
  category: InvisibleCategory;
  widthHint: 'zero' | 'narrow' | 'medium' | 'wide';
  featured?: boolean;
  compatibility: string;
}

export const INVISIBLE_CHARS: InvisibleCharEntry[] = [
  // High-Compatibility Blank Fillers
  {
    char: '\u3164',
    codePoint: 'U+3164',
    decimalEntity: '&#12644;',
    jsEscape: '\\u3164',
    name: 'Hangul Filler',
    shortTag: 'HF',
    category: 'filler',
    widthHint: 'wide',
    featured: true,
    compatibility: 'WhatsApp blank messages, Instagram line breaks, Free Fire / PUBG / Fortnite names',
  },
  {
    char: '\u2800',
    codePoint: 'U+2800',
    decimalEntity: '&#10240;',
    jsEscape: '\\u2800',
    name: 'Braille Pattern Blank',
    shortTag: 'BRAILLE',
    category: 'filler',
    widthHint: 'medium',
    featured: true,
    compatibility: 'Discord blank names, Instagram captions, TikTok bio spacing, gaming nicknames',
  },
  {
    char: '\uFFA0',
    codePoint: 'U+FFA0',
    decimalEntity: '&#65440;',
    jsEscape: '\\uFFA0',
    name: 'Halfwidth Hangul Filler',
    shortTag: 'HWHF',
    category: 'filler',
    widthHint: 'narrow',
    compatibility: 'Alternative blank character when U+3164 is restricted or too wide',
  },
  {
    char: '\u115F',
    codePoint: 'U+115F',
    decimalEntity: '&#4447;',
    jsEscape: '\\u115F',
    name: 'Hangul Choseong Filler',
    shortTag: 'HCF',
    category: 'filler',
    widthHint: 'wide',
    compatibility: 'Empty usernames and form placeholders accepting Hangul Jamo',
  },
  {
    char: '\u1160',
    codePoint: 'U+1160',
    decimalEntity: '&#4448;',
    jsEscape: '\\u1160',
    name: 'Hangul Jungseong Filler',
    shortTag: 'HJF',
    category: 'filler',
    widthHint: 'wide',
    compatibility: 'Empty bio lines and social posts',
  },
  {
    char: '\u17B4',
    codePoint: 'U+17B4',
    decimalEntity: '&#6068;',
    jsEscape: '\\u17B4',
    name: 'Khmer Vowel Inherent Aq',
    shortTag: 'KVA',
    category: 'filler',
    widthHint: 'zero',
    compatibility: 'Invisible placeholder in legacy platforms',
  },
  {
    char: '\u17B5',
    codePoint: 'U+17B5',
    decimalEntity: '&#6069;',
    jsEscape: '\\u17B5',
    name: 'Khmer Vowel Inherent Aa',
    shortTag: 'KVAA',
    category: 'filler',
    widthHint: 'zero',
    compatibility: 'Invisible placeholder in legacy platforms',
  },
  {
    char: '\u180E',
    codePoint: 'U+180E',
    decimalEntity: '&#6158;',
    jsEscape: '\\u180E',
    name: 'Mongolian Vowel Separator',
    shortTag: 'MVS',
    category: 'filler',
    widthHint: 'zero',
    compatibility: 'Compact invisible delimiter (renders zero-width on modern OSes)',
  },

  // Zero-Width & Invisible Formatters
  {
    char: '\u200B',
    codePoint: 'U+200B',
    decimalEntity: '&#8203;',
    jsEscape: '\\u200B',
    name: 'Zero-Width Space',
    shortTag: 'ZWSP',
    category: 'zero-width',
    widthHint: 'zero',
    featured: true,
    compatibility: 'Discord empty messages, preventing auto-linking, invisible line-wrap hints',
  },
  {
    char: '\u200C',
    codePoint: 'U+200C',
    decimalEntity: '&#8204;',
    htmlEntity: '&zwnj;',
    jsEscape: '\\u200C',
    name: 'Zero-Width Non-Joiner',
    shortTag: 'ZWNJ',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'Separates ligatures/emojis without adding visible space',
  },
  {
    char: '\u200D',
    codePoint: 'U+200D',
    decimalEntity: '&#8205;',
    htmlEntity: '&zwj;',
    jsEscape: '\\u200D',
    name: 'Zero-Width Joiner',
    shortTag: 'ZWJ',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'Joins emoji sequences and prevents trim-on-submit in some forms',
  },
  {
    char: '\u2060',
    codePoint: 'U+2060',
    decimalEntity: '&#8288;',
    jsEscape: '\\u2060',
    name: 'Word Joiner',
    shortTag: 'WJ',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'Prevents line breaks without adding width; modern replacement for U+FEFF',
  },
  {
    char: '\uFEFF',
    codePoint: 'U+FEFF',
    decimalEntity: '&#65279;',
    jsEscape: '\\uFEFF',
    name: 'Zero-Width No-Break Space (BOM)',
    shortTag: 'ZWNBSP',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'UTF-8 Byte Order Mark / zero-width non-breaking test token',
  },
  {
    char: '\u00AD',
    codePoint: 'U+00AD',
    decimalEntity: '&#173;',
    htmlEntity: '&shy;',
    jsEscape: '\\u00AD',
    name: 'Soft Hyphen',
    shortTag: 'SHY',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'Invisible unless a word breaks across lines',
  },
  {
    char: '\u034F',
    codePoint: 'U+034F',
    decimalEntity: '&#847;',
    jsEscape: '\\u034F',
    name: 'Combining Grapheme Joiner',
    shortTag: 'CGJ',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'Email preheader padding & invisible formatting guard',
  },
  {
    char: '\u2061',
    codePoint: 'U+2061',
    decimalEntity: '&#8289;',
    jsEscape: '\\u2061',
    name: 'Function Application',
    shortTag: 'FA',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'Invisible math operator',
  },
  {
    char: '\u2062',
    codePoint: 'U+2062',
    decimalEntity: '&#8290;',
    jsEscape: '\\u2062',
    name: 'Invisible Times',
    shortTag: 'ITIMES',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'Invisible math multiplication separator',
  },
  {
    char: '\u2063',
    codePoint: 'U+2063',
    decimalEntity: '&#8291;',
    jsEscape: '\\u2063',
    name: 'Invisible Separator',
    shortTag: 'ISEP',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'Invisible math list delimiter',
  },
  {
    char: '\u2064',
    codePoint: 'U+2064',
    decimalEntity: '&#8292;',
    jsEscape: '\\u2064',
    name: 'Invisible Plus',
    shortTag: 'IPLUS',
    category: 'zero-width',
    widthHint: 'zero',
    compatibility: 'Invisible math addition operator',
  },

  // Typographic & Fixed-Width Spaces
  {
    char: '\u00A0',
    codePoint: 'U+00A0',
    decimalEntity: '&#160;',
    htmlEntity: '&nbsp;',
    jsEscape: '\\u00A0',
    name: 'No-Break Space',
    shortTag: 'NBSP',
    category: 'space',
    widthHint: 'narrow',
    compatibility: 'Prevents automatic line wrap and whitespace collapse in HTML/forms',
  },
  {
    char: '\u2000',
    codePoint: 'U+2000',
    decimalEntity: '&#8192;',
    jsEscape: '\\u2000',
    name: 'En Quad',
    shortTag: 'ENQUAD',
    category: 'space',
    widthHint: 'medium',
    compatibility: 'Typographic half-em indentation space',
  },
  {
    char: '\u2001',
    codePoint: 'U+2001',
    decimalEntity: '&#8193;',
    jsEscape: '\\u2001',
    name: 'Em Quad',
    shortTag: 'EMQUAD',
    category: 'space',
    widthHint: 'wide',
    compatibility: 'Typographic full-em square space',
  },
  {
    char: '\u2002',
    codePoint: 'U+2002',
    decimalEntity: '&#8194;',
    htmlEntity: '&ensp;',
    jsEscape: '\\u2002',
    name: 'En Space',
    shortTag: 'ENSP',
    category: 'space',
    widthHint: 'medium',
    compatibility: 'Fixed half-em space that bypasses space-trimming in some bio fields',
  },
  {
    char: '\u2003',
    codePoint: 'U+2003',
    decimalEntity: '&#8195;',
    htmlEntity: '&emsp;',
    jsEscape: '\\u2003',
    name: 'Em Space',
    shortTag: 'EMSP',
    category: 'space',
    widthHint: 'wide',
    compatibility: 'Wide typographic indentation and social bio centering',
  },
  {
    char: '\u2004',
    codePoint: 'U+2004',
    decimalEntity: '&#8196;',
    jsEscape: '\\u2004',
    name: 'Three-Per-Em Space',
    shortTag: '3/EM',
    category: 'space',
    widthHint: 'narrow',
    compatibility: '1/3 em typographic spacing',
  },
  {
    char: '\u2005',
    codePoint: 'U+2005',
    decimalEntity: '&#8197;',
    jsEscape: '\\u2005',
    name: 'Four-Per-Em Space',
    shortTag: '4/EM',
    category: 'space',
    widthHint: 'narrow',
    compatibility: '1/4 em typographic spacing',
  },
  {
    char: '\u2006',
    codePoint: 'U+2006',
    decimalEntity: '&#8198;',
    jsEscape: '\\u2006',
    name: 'Six-Per-Em Space',
    shortTag: '6/EM',
    category: 'space',
    widthHint: 'narrow',
    compatibility: '1/6 em micro-spacing',
  },
  {
    char: '\u2007',
    codePoint: 'U+2007',
    decimalEntity: '&#8199;',
    jsEscape: '\\u2007',
    name: 'Figure Space',
    shortTag: 'FIGSP',
    category: 'space',
    widthHint: 'medium',
    featured: true,
    compatibility: 'Tabular digit-width blank character; great medium spacer',
  },
  {
    char: '\u2008',
    codePoint: 'U+2008',
    decimalEntity: '&#8200;',
    jsEscape: '\\u2008',
    name: 'Punctuation Space',
    shortTag: 'PUNCSP',
    category: 'space',
    widthHint: 'narrow',
    compatibility: 'Width of a period/comma',
  },
  {
    char: '\u2009',
    codePoint: 'U+2009',
    decimalEntity: '&#8201;',
    htmlEntity: '&thinsp;',
    jsEscape: '\\u2009',
    name: 'Thin Space',
    shortTag: 'THINSP',
    category: 'space',
    widthHint: 'narrow',
    compatibility: 'Fine typographic gap between characters or punctuation',
  },
  {
    char: '\u200A',
    codePoint: 'U+200A',
    decimalEntity: '&#8202;',
    jsEscape: '\\u200A',
    name: 'Hair Space',
    shortTag: 'HAIRSP',
    category: 'space',
    widthHint: 'narrow',
    compatibility: 'Thinnest visible Unicode space',
  },
  {
    char: '\u202F',
    codePoint: 'U+202F',
    decimalEntity: '&#8239;',
    jsEscape: '\\u202F',
    name: 'Narrow No-Break Space',
    shortTag: 'NNBSP',
    category: 'space',
    widthHint: 'narrow',
    compatibility: 'French/typographic narrow non-breaking space',
  },
  {
    char: '\u205F',
    codePoint: 'U+205F',
    decimalEntity: '&#8287;',
    jsEscape: '\\u205F',
    name: 'Medium Mathematical Space',
    shortTag: 'MMSP',
    category: 'space',
    widthHint: 'narrow',
    compatibility: '4/18 em mathematical spacer',
  },
  {
    char: '\u3000',
    codePoint: 'U+3000',
    decimalEntity: '&#12288;',
    jsEscape: '\\u3000',
    name: 'Ideographic Space',
    shortTag: 'IDSP',
    category: 'space',
    widthHint: 'wide',
    compatibility: 'Fullwidth CJK blank space for wide alignment & bio padding',
  },

  // Bidi & Directional Controls
  {
    char: '\u061C',
    codePoint: 'U+061C',
    decimalEntity: '&#1564;',
    jsEscape: '\\u061C',
    name: 'Arabic Letter Mark',
    shortTag: 'ALM',
    category: 'bidi',
    widthHint: 'zero',
    compatibility: 'Zero-width RTL directional formatting mark',
  },
  {
    char: '\u200E',
    codePoint: 'U+200E',
    decimalEntity: '&#8206;',
    htmlEntity: '&lrm;',
    jsEscape: '\\u200E',
    name: 'Left-to-Right Mark',
    shortTag: 'LRM',
    category: 'bidi',
    widthHint: 'zero',
    compatibility: 'Zero-width LTR mark to stabilize mixed-script punctuation',
  },
  {
    char: '\u200F',
    codePoint: 'U+200F',
    decimalEntity: '&#8207;',
    htmlEntity: '&rlm;',
    jsEscape: '\\u200F',
    name: 'Right-to-Left Mark',
    shortTag: 'RLM',
    category: 'bidi',
    widthHint: 'zero',
    compatibility: 'Zero-width RTL directional marker',
  },
  {
    char: '\u2066',
    codePoint: 'U+2066',
    decimalEntity: '&#8294;',
    jsEscape: '\\u2066',
    name: 'Left-to-Right Isolate',
    shortTag: 'LRI',
    category: 'bidi',
    widthHint: 'zero',
    compatibility: 'Unicode bidi isolate control',
  },
  {
    char: '\u2067',
    codePoint: 'U+2067',
    decimalEntity: '&#8295;',
    jsEscape: '\\u2067',
    name: 'Right-to-Left Isolate',
    shortTag: 'RLI',
    category: 'bidi',
    widthHint: 'zero',
    compatibility: 'Unicode bidi isolate control',
  },
  {
    char: '\u2068',
    codePoint: 'U+2068',
    decimalEntity: '&#8296;',
    jsEscape: '\\u2068',
    name: 'First Strong Isolate',
    shortTag: 'FSI',
    category: 'bidi',
    widthHint: 'zero',
    compatibility: 'Unicode bidi isolate control',
  },
  {
    char: '\u2069',
    codePoint: 'U+2069',
    decimalEntity: '&#8297;',
    jsEscape: '\\u2069',
    name: 'Pop Directional Isolate',
    shortTag: 'PDI',
    category: 'bidi',
    widthHint: 'zero',
    compatibility: 'Closes a directional isolate span',
  },
  {
    char: '\u2028',
    codePoint: 'U+2028',
    decimalEntity: '&#8232;',
    jsEscape: '\\u2028',
    name: 'Line Separator',
    shortTag: 'LS',
    category: 'bidi',
    widthHint: 'zero',
    compatibility: 'Unicode unambiguous line break',
  },
  {
    char: '\u2029',
    codePoint: 'U+2029',
    decimalEntity: '&#8233;',
    jsEscape: '\\u2029',
    name: 'Paragraph Separator',
    shortTag: 'PS',
    category: 'bidi',
    widthHint: 'zero',
    compatibility: 'Unicode unambiguous paragraph break',
  },
];

const CHAR_LOOKUP = new Map<string, InvisibleCharEntry>(
  INVISIBLE_CHARS.map((entry) => [entry.char, entry])
);

const EXTRA_INVISIBLE_REGEX =
  /[\u00A0\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180B-\u180E\u2000-\u200F\u2028-\u202F\u205F-\u206F\u2800\u3000\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFFC]/u;

export interface InspectedToken {
  type: 'text' | 'invisible';
  value: string;
  codePoint?: string;
  name?: string;
  shortTag?: string;
}

export interface InspectionSummaryItem {
  codePoint: string;
  name: string;
  shortTag: string;
  count: number;
}

export interface InspectionResult {
  totalInvisible: number;
  tokens: InspectedToken[];
  breakdown: InspectionSummaryItem[];
}

export function inspectInvisibleCharacters(text: string): InspectionResult {
  if (!text) {
    return { totalInvisible: 0, tokens: [], breakdown: [] };
  }

  const tokens: InspectedToken[] = [];
  const counts = new Map<string, InspectionSummaryItem>();
  let totalInvisible = 0;
  let textBuffer = '';

  for (const ch of text) {
    const known = CHAR_LOOKUP.get(ch);
    const isHidden = Boolean(known) || EXTRA_INVISIBLE_REGEX.test(ch);

    if (isHidden) {
      if (textBuffer) {
        tokens.push({ type: 'text', value: textBuffer });
        textBuffer = '';
      }
      totalInvisible++;
      const cpNum = ch.codePointAt(0) ?? 0;
      const codePoint = known?.codePoint ?? `U+${cpNum.toString(16).toUpperCase().padStart(4, '0')}`;
      const name = known?.name ?? 'Unicode Format / Invisible Character';
      const shortTag = known?.shortTag ?? codePoint;

      tokens.push({
        type: 'invisible',
        value: ch,
        codePoint,
        name,
        shortTag,
      });

      const existing = counts.get(codePoint);
      if (existing) {
        existing.count++;
      } else {
        counts.set(codePoint, { codePoint, name, shortTag, count: 1 });
      }
    } else {
      textBuffer += ch;
    }
  }

  if (textBuffer) {
    tokens.push({ type: 'text', value: textBuffer });
  }

  const breakdown = Array.from(counts.values()).sort((a, b) => b.count - a.count);

  return { totalInvisible, tokens, breakdown };
}

export function stripInvisibleCharacters(text: string): string {
  if (!text) return '';
  let out = '';
  for (const ch of text) {
    if (!CHAR_LOOKUP.has(ch) && !EXTRA_INVISIBLE_REGEX.test(ch)) {
      out += ch;
    }
  }
  return out;
}

export function formatSocialLineBreaks(text: string, fillerChar = '\u3164'): string {
  if (!text) return '';
  return text
    .split(/\r?\n/)
    .map((line) => (line.trim().length === 0 ? fillerChar : line))
    .join('\n');
}
