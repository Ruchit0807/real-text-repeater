import { splitGraphemes } from './text-utils';

export type CaseMode =
  | 'upper'
  | 'lower'
  | 'title'
  | 'sentence'
  | 'alternating'
  | 'inverse'
  | 'camel'
  | 'pascal'
  | 'snake'
  | 'screaming-snake'
  | 'kebab'
  | 'dot';

export interface CaseOption {
  id: CaseMode;
  label: string;
  sample: string;
}

export const CASE_OPTIONS: CaseOption[] = [
  { id: 'upper', label: 'UPPERCASE', sample: 'REAL TEXT' },
  { id: 'lower', label: 'lowercase', sample: 'real text' },
  { id: 'title', label: 'Title Case', sample: 'Real Text' },
  { id: 'sentence', label: 'Sentence case', sample: 'Real text' },
  { id: 'alternating', label: 'aLtErNaTiNg', sample: 'rEaL tExT' },
  { id: 'inverse', label: 'iNVERSE cASE', sample: 'rEAL tEXT' },
  { id: 'camel', label: 'camelCase', sample: 'realText' },
  { id: 'pascal', label: 'PascalCase', sample: 'RealText' },
  { id: 'snake', label: 'snake_case', sample: 'real_text' },
  { id: 'screaming-snake', label: 'CONSTANT_CASE', sample: 'REAL_TEXT' },
  { id: 'kebab', label: 'kebab-case', sample: 'real-text' },
  { id: 'dot', label: 'dot.case', sample: 'real.text' },
];

const MINOR_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet',
]);

function extractWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_\-.]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export function convertCase(text: string, mode: CaseMode): string {
  if (!text) return '';

  switch (mode) {
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'title': {
      const words = text.toLowerCase().split(/(\s+)/);
      const wordIndices = words.reduce<number[]>((acc, token, idx) => {
        if (!/^\s+$/.test(token) && token.length > 0) acc.push(idx);
        return acc;
      }, []);
      const lastWordIdx = wordIndices[wordIndices.length - 1];
      return words
        .map((token, idx) => {
          if (/^\s+$/.test(token) || !token) return token;
          if (idx !== wordIndices[0] && idx !== lastWordIdx && MINOR_WORDS.has(token)) {
            return token;
          }
          return token.charAt(0).toUpperCase() + token.slice(1);
        })
        .join('');
    }
    case 'sentence':
      return text
        .toLowerCase()
        .replace(/(^\s*[a-z])|([.!?]\s+[a-z])|(\n\s*[a-z])/g, (match) => match.toUpperCase());
    case 'alternating': {
      let toggle = false;
      return splitGraphemes(text)
        .map((ch) => {
          if (/[a-zA-Z]/.test(ch)) {
            const out = toggle ? ch.toUpperCase() : ch.toLowerCase();
            toggle = !toggle;
            return out;
          }
          return ch;
        })
        .join('');
    }
    case 'inverse':
      return splitGraphemes(text)
        .map((ch) => (ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()))
        .join('');
    case 'camel': {
      const words = extractWords(text.toLowerCase());
      return words
        .map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1)))
        .join('');
    }
    case 'pascal': {
      const words = extractWords(text.toLowerCase());
      return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
    }
    case 'snake':
      return extractWords(text.toLowerCase()).join('_');
    case 'screaming-snake':
      return extractWords(text.toUpperCase()).join('_');
    case 'kebab':
      return extractWords(text.toLowerCase()).join('-');
    case 'dot':
      return extractWords(text.toLowerCase()).join('.');
  }
}

/* ---------------- Unicode Style Mappers ---------------- */

export type UnicodeStyleCategory =
  | 'serif-sans'
  | 'script-gothic'
  | 'small'
  | 'big'
  | 'decorated';

export interface UnicodeStyleDef {
  id: string;
  name: string;
  category: UnicodeStyleCategory;
  transform: (text: string) => string;
}

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

function mapByOffset(
  text: string,
  upperStart: number,
  lowerStart: number,
  digitStart?: number,
  exceptions: Record<string, string> = {}
): string {
  return splitGraphemes(text)
    .map((ch) => {
      if (exceptions[ch]) return exceptions[ch];
      const uIdx = UPPER.indexOf(ch);
      if (uIdx !== -1) return String.fromCodePoint(upperStart + uIdx);
      const lIdx = LOWER.indexOf(ch);
      if (lIdx !== -1) return String.fromCodePoint(lowerStart + lIdx);
      if (digitStart !== undefined) {
        const dIdx = DIGITS.indexOf(ch);
        if (dIdx !== -1) return String.fromCodePoint(digitStart + dIdx);
      }
      return ch;
    })
    .join('');
}

function mapByLookup(text: string, lookup: Record<string, string>, fallbackLower = false): string {
  return splitGraphemes(text)
    .map((ch) => {
      if (lookup[ch]) return lookup[ch];
      if (fallbackLower && lookup[ch.toLowerCase()]) return lookup[ch.toLowerCase()];
      return ch;
    })
    .join('');
}

function buildLookup(keys: string, values: string[]): Record<string, string> {
  const map: Record<string, string> = {};
  for (let i = 0; i < keys.length; i++) {
    if (values[i]) map[keys[i]] = values[i];
  }
  return map;
}

const SMALL_CAPS_MAP = buildLookup(
  LOWER,
  ['ᴀ','ʙ','ᴄ','ᴅ','ᴇ','ꜰ','ɢ','ʜ','ɪ','ᴊ','ᴋ','ʟ','ᴍ','ɴ','ᴏ','ᴘ','ǫ','ʀ','ꜱ','ᴛ','ᴜ','ᴠ','ᴡ','x','ʏ','ᴢ']
);

const SUPERSCRIPT_MAP = buildLookup(
  UPPER + LOWER + DIGITS + '+-=()',
  [
    'ᴬ','ᴮ','ᶜ','ᴰ','ᴱ','ᶠ','ᴳ','ᴴ','ᴵ','ᴶ','ᴷ','ᴸ','ᴹ','ᴺ','ᴼ','ᴾ','Q','ᴿ','ˢ','ᵀ','ᵁ','ⱽ','ᵂ','ˣ','ʸ','ᶻ',
    'ᵃ','ᵇ','ᶜ','ᵈ','ᵉ','ᶠ','ᵍ','ʰ','ⁱ','ʲ','ᵏ','ˡ','ᵐ','ⁿ','ᵒ','ᵖ','q','ʳ','ˢ','ᵗ','ᵘ','ᵛ','ʷ','ˣ','ʸ','ᶻ',
    '⁰','¹','²','³','⁴','⁵','⁶','⁷','⁸','⁹','⁺','⁻','⁼','⁽','⁾',
  ]
);

const SUBSCRIPT_MAP = buildLookup(
  'aeoxhklmnprstuvij' + DIGITS + '+-=()',
  [
    'ₐ','ₑ','ₒ','ₓ','ₕ','ₖ','ₗ','ₘ','ₙ','ₚ','ᵣ','ₛ','ₜ','ᵤ','ᵥ','ᵢ','ⱼ',
    '₀','₁','₂','₃','₄','₅','₆','₇','₈','₉','₊','₋','₌','₍','₎',
  ]
);

const SQUARED_MAP = buildLookup(
  UPPER,
  ['🄰','🄱','🄲','🄳','🄴','🄵','🄶','🄷','🄸','🄹','🄺','🄻','🄼','🄽','🄾','🄿','🅀','🅁','🅂','🅃','🅄','🅅','🅆','🅇','🅈','🅉']
);

const NEG_SQUARED_MAP = buildLookup(
  UPPER,
  ['🅰','🅱','🅲','🅳','🅴','🅵','🅶','🅷','🅸','🅹','🅺','🅻','🅼','🅽','🅾','🅿','🆀','🆁','🆂','🆃','🆄','🆅','🆆','🆇','🆈','🆉']
);

const CIRCLED_DIGITS = ['⓪','①','②','③','④','⑤','⑥','⑦','⑧','⑨'];
const NEG_CIRCLED_MAP = buildLookup(
  UPPER + DIGITS,
  [
    '🅐','🅑','🅒','🅓','🅔','🅕','🅖','🅗','🅘','🅙','🅚','🅛','🅜','🅝','🅞','🅟','🅠','🅡','🅢','🅣','🅤','🅥','🅦','🅧','🅨','🅩',
    '⓿','❶','❷','❸','❹','❺','❻','❼','❽','❾',
  ]
);

const PARENTHESIZED_MAP = buildLookup(
  LOWER + '123456789',
  [
    '⒜','⒝','⒞','⒟','⒠','⒡','⒢','⒣','⒤','⒥','⒦','⒧','⒨','⒩','⒪','⒫','⒬','⒭','⒮','⒯','⒰','⒱','⒲','⒳','⒴','⒵',
    '⑴','⑵','⑶','⑷','⑸','⑹','⑺','⑻','⑼',
  ]
);

const COMBINING = (text: string, mark: string) =>
  splitGraphemes(text)
    .map((ch) => (/\s/.test(ch) ? ch : ch + mark))
    .join('');

export const UNICODE_STYLES: UnicodeStyleDef[] = [
  {
    id: 'bold-sans',
    name: 'Bold Sans',
    category: 'serif-sans',
    transform: (t) => mapByOffset(t, 0x1d5d4, 0x1d5ee, 0x1d7ec),
  },
  {
    id: 'italic-sans',
    name: 'Italic Sans',
    category: 'serif-sans',
    transform: (t) => mapByOffset(t, 0x1d608, 0x1d622),
  },
  {
    id: 'bold-italic-sans',
    name: 'Bold Italic Sans',
    category: 'serif-sans',
    transform: (t) => mapByOffset(t, 0x1d63c, 0x1d656),
  },
  {
    id: 'bold-serif',
    name: 'Bold Serif',
    category: 'serif-sans',
    transform: (t) => mapByOffset(t, 0x1d400, 0x1d41a, 0x1d7ce),
  },
  {
    id: 'italic-serif',
    name: 'Italic Serif',
    category: 'serif-sans',
    transform: (t) => mapByOffset(t, 0x1d434, 0x1d44e, undefined, { h: 'ℎ' }),
  },
  {
    id: 'bold-italic-serif',
    name: 'Bold Italic Serif',
    category: 'serif-sans',
    transform: (t) => mapByOffset(t, 0x1d468, 0x1d482),
  },
  {
    id: 'monospace',
    name: 'Monospace',
    category: 'serif-sans',
    transform: (t) => mapByOffset(t, 0x1d670, 0x1d68a, 0x1d7f6),
  },
  {
    id: 'double-struck',
    name: 'Double-Struck',
    category: 'serif-sans',
    transform: (t) =>
      mapByOffset(t, 0x1d538, 0x1d552, 0x1d7d8, {
        C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ',
      }),
  },
  {
    id: 'cursive',
    name: 'Cursive Script',
    category: 'script-gothic',
    transform: (t) =>
      mapByOffset(t, 0x1d49c, 0x1d4b6, undefined, {
        B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ',
      }),
  },
  {
    id: 'bold-cursive',
    name: 'Bold Cursive',
    category: 'script-gothic',
    transform: (t) => mapByOffset(t, 0x1d4d0, 0x1d4ea),
  },
  {
    id: 'gothic',
    name: 'Gothic Fraktur',
    category: 'script-gothic',
    transform: (t) =>
      mapByOffset(t, 0x1d504, 0x1d51e, undefined, {
        C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ',
      }),
  },
  {
    id: 'bold-gothic',
    name: 'Bold Fraktur',
    category: 'script-gothic',
    transform: (t) => mapByOffset(t, 0x1d56c, 0x1d586),
  },
  {
    id: 'small-caps',
    name: 'Small Caps',
    category: 'small',
    transform: (t) => mapByLookup(t, SMALL_CAPS_MAP, true),
  },
  {
    id: 'superscript',
    name: 'Superscript (Tiny)',
    category: 'small',
    transform: (t) => mapByLookup(t, SUPERSCRIPT_MAP),
  },
  {
    id: 'subscript',
    name: 'Subscript',
    category: 'small',
    transform: (t) => mapByLookup(t.toLowerCase(), SUBSCRIPT_MAP),
  },
  {
    id: 'fullwidth',
    name: 'Fullwidth Vaporwave',
    category: 'big',
    transform: (t) =>
      splitGraphemes(t)
        .map((ch) => {
          if (ch === ' ') return '\u3000';
          const code = ch.codePointAt(0) ?? 0;
          if (code >= 33 && code <= 126) return String.fromCodePoint(code + 0xfee0);
          return ch;
        })
        .join(''),
  },
  {
    id: 'circled',
    name: 'Circled Bubble',
    category: 'big',
    transform: (t) =>
      splitGraphemes(t)
        .map((ch) => {
          const u = UPPER.indexOf(ch);
          if (u !== -1) return String.fromCodePoint(0x24b6 + u);
          const l = LOWER.indexOf(ch);
          if (l !== -1) return String.fromCodePoint(0x24d0 + l);
          const d = DIGITS.indexOf(ch);
          if (d !== -1) return CIRCLED_DIGITS[d];
          return ch;
        })
        .join(''),
  },
  {
    id: 'negative-circled',
    name: 'Negative Circled',
    category: 'big',
    transform: (t) => mapByLookup(t.toUpperCase(), NEG_CIRCLED_MAP),
  },
  {
    id: 'squared',
    name: 'Squared Letters',
    category: 'big',
    transform: (t) => mapByLookup(t.toUpperCase(), SQUARED_MAP),
  },
  {
    id: 'negative-squared',
    name: 'Negative Squared',
    category: 'big',
    transform: (t) => mapByLookup(t.toUpperCase(), NEG_SQUARED_MAP),
  },
  {
    id: 'regional-indicator',
    name: 'Regional Indicator',
    category: 'big',
    transform: (t) =>
      splitGraphemes(t.toUpperCase())
        .map((ch) => {
          const idx = UPPER.indexOf(ch);
          return idx !== -1 ? `${String.fromCodePoint(0x1f1e6 + idx)} ` : ch;
        })
        .join('')
        .trim(),
  },
  {
    id: 'parenthesized',
    name: 'Parenthesized',
    category: 'decorated',
    transform: (t) => mapByLookup(t.toLowerCase(), PARENTHESIZED_MAP),
  },
  {
    id: 'strikethrough',
    name: 'Strikethrough',
    category: 'decorated',
    transform: (t) => COMBINING(t, '\u0336'),
  },
  {
    id: 'underline',
    name: 'Underline',
    category: 'decorated',
    transform: (t) => COMBINING(t, '\u0332'),
  },
  {
    id: 'double-underline',
    name: 'Double Underline',
    category: 'decorated',
    transform: (t) => COMBINING(t, '\u0333'),
  },
  {
    id: 'slash-through',
    name: 'Slash Through',
    category: 'decorated',
    transform: (t) => COMBINING(t, '\u0338'),
  },
  {
    id: 'sparkle-frame',
    name: 'Sparkle Frame',
    category: 'decorated',
    transform: (t) => (t ? `✨ ${t} ✨` : ''),
  },
  {
    id: 'bracket-frame',
    name: 'Japanese Brackets',
    category: 'decorated',
    transform: (t) => (t ? `『 ${t} 』` : ''),
  },
];

/* ---------------- Reverse & Upside Down ---------------- */

const FLIP_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l',
  m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x',
  y: 'ʎ', z: 'z',
  A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I', J: 'ſ', K: 'ʞ', L: '˥',
  M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ', S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X',
  Y: '⅄', Z: 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6',
  '.': '˙', ',': '\'', '\'': ',', '"': '„', '?': '¿', '!': '¡', '(': ')', ')': '(', '[': ']', ']': '[',
  '{': '}', '}': '{', '<': '>', '>': '<', '&': '⅋', '_': '‾', '/': '\\', '\\': '/',
};

export type ReverseFlipMode =
  | 'reverse-chars'
  | 'reverse-words'
  | 'reverse-each-word'
  | 'reverse-lines'
  | 'upside-down'
  | 'flip-only';

export function transformReverseFlip(text: string, mode: ReverseFlipMode): string {
  if (!text) return '';
  switch (mode) {
    case 'reverse-chars':
      return splitGraphemes(text).reverse().join('');
    case 'reverse-words':
      return text.split(/(\s+)/).reverse().join('');
    case 'reverse-each-word':
      return text
        .split(/(\s+)/)
        .map((part) => (/^\s+$/.test(part) ? part : splitGraphemes(part).reverse().join('')))
        .join('');
    case 'reverse-lines':
      return text.split(/\r?\n/).reverse().join('\n');
    case 'upside-down':
      return splitGraphemes(text)
        .map((ch) => FLIP_MAP[ch] ?? ch)
        .reverse()
        .join('');
    case 'flip-only':
      return splitGraphemes(text)
        .map((ch) => FLIP_MAP[ch] ?? ch)
        .join('');
  }
}

/* ---------------- Zalgo / Glitch Engine ---------------- */

const ZALGO_UP = [
  '\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310', '\u0352', '\u0357',
  '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0343', '\u0344', '\u034a', '\u034b', '\u034c',
  '\u0303', '\u0302', '\u030c', '\u0350', '\u0300', '\u0301', '\u030b', '\u030f', '\u0312', '\u0313',
  '\u0314', '\u033d', '\u0309', '\u0363', '\u0364', '\u0365', '\u0366', '\u0367', '\u0368', '\u0369',
];
const ZALGO_MID = [
  '\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327', '\u0328', '\u0334',
  '\u0335', '\u0336', '\u034f', '\u035c', '\u035d', '\u035e', '\u035f', '\u0360', '\u0362', '\u0338',
];
const ZALGO_DOWN = [
  '\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f', '\u0320', '\u0324',
  '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c', '\u032d', '\u032e', '\u032f', '\u0330',
  '\u0331', '\u0332', '\u0333', '\u0339', '\u033a', '\u033b', '\u033c', '\u0345', '\u0347', '\u0348',
  '\u0349', '\u034d', '\u034e', '\u0353', '\u0354', '\u0355', '\u0356', '\u0359', '\u035a', '\u0323',
];

export interface ZalgoOptions {
  intensity: number; // 1 to 15
  above: boolean;
  middle: boolean;
  below: boolean;
  seed?: number;
}

function seededRandom(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function generateZalgo(text: string, opts: ZalgoOptions): string {
  if (!text) return '';
  const rand = opts.seed !== undefined ? seededRandom(opts.seed) : Math.random;
  const maxMarks = Math.max(1, Math.min(15, opts.intensity));
  const pick = (pool: string[]) => pool[Math.floor(rand() * pool.length)];

  return splitGraphemes(text)
    .map((ch) => {
      if (/\s/.test(ch)) return ch;
      let out = ch;
      const upCount = opts.above ? Math.max(1, Math.round(rand() * maxMarks)) : 0;
      const midCount = opts.middle ? Math.max(0, Math.round(rand() * Math.ceil(maxMarks / 3))) : 0;
      const downCount = opts.below ? Math.max(1, Math.round(rand() * maxMarks)) : 0;

      for (let i = 0; i < upCount; i++) out += pick(ZALGO_UP);
      for (let i = 0; i < midCount; i++) out += pick(ZALGO_MID);
      for (let i = 0; i < downCount; i++) out += pick(ZALGO_DOWN);
      return out;
    })
    .join('');
}

export function unglitchText(text: string): string {
  return text.normalize('NFD').replace(/\p{Mn}+/gu, '').normalize('NFC');
}
