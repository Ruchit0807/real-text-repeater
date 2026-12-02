import { convertCase, generateZalgo, transformReverseFlip, UNICODE_STYLES } from './unicode-styles';
import { resolveEscapeSequences } from './text-utils';

export type InlineTransformMode =
  | 'none'
  | 'upper'
  | 'lower'
  | 'title'
  | 'reverse'
  | 'flip'
  | 'bold-sans'
  | 'small-caps'
  | 'zalgo';

export type SeparatorPreset = 'none' | 'newline' | 'space' | 'comma' | 'custom';

export type NumberingMode = 'none' | 'dot' | 'paren' | 'padded' | 'template';

export interface RepeatConfig {
  text: string;
  count: number;
  separatorPreset: SeparatorPreset;
  customSeparator: string;
  addNewLine: boolean;
  addSpace: boolean;
  trailingDelimiter: boolean;
  prefix: string;
  suffix: string;
  numbering: NumberingMode;
  transform: InlineTransformMode;
  shuffleLines: boolean;
}

export interface RepeatResult {
  fullText: string;
  previewText: string;
  previewTruncated: boolean;
  requestedCount: number;
  actualCount: number;
  cappedByLength: boolean;
  delimiter: string;
}

export const MAX_REPETITIONS = 1_000_000;
export const MAX_OUTPUT_CHARS = 5_000_000;
export const MAX_PREVIEW_CHARS = 50_000;

export function applyInlineTransform(text: string, mode: InlineTransformMode): string {
  if (!text || mode === 'none') return text;
  switch (mode) {
    case 'upper':
      return convertCase(text, 'upper');
    case 'lower':
      return convertCase(text, 'lower');
    case 'title':
      return convertCase(text, 'title');
    case 'reverse':
      return transformReverseFlip(text, 'reverse-chars');
    case 'flip':
      return transformReverseFlip(text, 'upside-down');
    case 'bold-sans':
      return UNICODE_STYLES.find((s) => s.id === 'bold-sans')?.transform(text) ?? text;
    case 'small-caps':
      return UNICODE_STYLES.find((s) => s.id === 'small-caps')?.transform(text) ?? text;
    case 'zalgo':
      return generateZalgo(text, { intensity: 4, above: true, middle: false, below: true, seed: 42 });
  }
}

export function resolveDelimiter(config: Pick<RepeatConfig, 'separatorPreset' | 'customSeparator' | 'addNewLine' | 'addSpace'>): string {
  let base = '';
  switch (config.separatorPreset) {
    case 'none':
      base = '';
      break;
    case 'newline':
      base = '\n';
      break;
    case 'space':
      base = ' ';
      break;
    case 'comma':
      base = ', ';
      break;
    case 'custom':
      base = resolveEscapeSequences(config.customSeparator);
      break;
  }

  if (config.separatorPreset !== 'newline' && config.addNewLine) {
    base += '\n';
  }
  if (config.separatorPreset !== 'space' && config.addSpace) {
    base += ' ';
  }
  return base;
}

function formatItem(
  baseText: string,
  index: number,
  totalWidth: number,
  prefix: string,
  suffix: string,
  numbering: NumberingMode
): string {
  const num = index + 1;
  let body = baseText;

  if (numbering === 'template' || baseText.includes('{i}')) {
    body = body.replace(/\{i\}/g, String(num));
  }

  let lead = '';
  if (numbering === 'dot') lead = `${num}. `;
  else if (numbering === 'paren') lead = `${num}) `;
  else if (numbering === 'padded') lead = `[${String(num).padStart(totalWidth, '0')}] `;

  return `${prefix}${lead}${body}${suffix}`;
}

export function generateRepeatedText(config: RepeatConfig): RepeatResult {
  const requestedCount = Math.max(1, Math.min(MAX_REPETITIONS, Math.floor(config.count || 1)));
  const delimiter = resolveDelimiter(config);
  const prefix = resolveEscapeSequences(config.prefix);
  const suffix = resolveEscapeSequences(config.suffix);

  if (!config.text && !prefix && !suffix) {
    return {
      fullText: '',
      previewText: '',
      previewTruncated: false,
      requestedCount,
      actualCount: 0,
      cappedByLength: false,
      delimiter,
    };
  }

  const transformed = applyInlineTransform(config.text, config.transform);
  const hasTemplateVar = transformed.includes('{i}');
  const needsPerItemLoop =
    config.numbering !== 'none' || hasTemplateVar || config.shuffleLines;

  let fullText = '';
  let actualCount = requestedCount;
  let cappedByLength = false;

  if (!needsPerItemLoop) {
    const unit = `${prefix}${transformed}${suffix}`;
    if (!unit && !delimiter) {
      return {
        fullText: '',
        previewText: '',
        previewTruncated: false,
        requestedCount,
        actualCount: 0,
        cappedByLength: false,
        delimiter,
      };
    }

    const stepLen = unit.length + delimiter.length;
    const maxSafeCount =
      stepLen > 0
        ? Math.floor((MAX_OUTPUT_CHARS + (config.trailingDelimiter ? 0 : delimiter.length)) / stepLen)
        : requestedCount;

    if (requestedCount > maxSafeCount) {
      actualCount = Math.max(1, maxSafeCount);
      cappedByLength = true;
    }

    if (actualCount === 1) {
      fullText = config.trailingDelimiter ? unit + delimiter : unit;
    } else {
      const chunk = unit + delimiter;
      fullText = chunk.repeat(actualCount - 1) + unit + (config.trailingDelimiter ? delimiter : '');
    }
  } else {
    const linesPool = config.shuffleLines
      ? transformed.split(/\r?\n/).filter((l) => l.length > 0)
      : [];
    const totalWidth = String(requestedCount).length;
    const chunks: string[] = [];
    let currentLength = 0;

    for (let i = 0; i < requestedCount; i++) {
      const source =
        config.shuffleLines && linesPool.length > 0
          ? linesPool[Math.floor(Math.random() * linesPool.length)]
          : transformed;
      const item = formatItem(source, i, totalWidth, prefix, suffix, config.numbering);
      const addDelim = i < requestedCount - 1 || config.trailingDelimiter ? delimiter : '';
      const piece = item + addDelim;

      if (currentLength + piece.length > MAX_OUTPUT_CHARS) {
        if (chunks.length === 0) {
          chunks.push(piece.slice(0, MAX_OUTPUT_CHARS));
          actualCount = 1;
        } else {
          actualCount = i;
          // Trim trailing delimiter from previous item if trailingDelimiter is false
          if (!config.trailingDelimiter && delimiter && chunks.length > 0) {
            const last = chunks[chunks.length - 1];
            if (last.endsWith(delimiter)) {
              chunks[chunks.length - 1] = last.slice(0, last.length - delimiter.length);
            }
          }
        }
        cappedByLength = true;
        break;
      }

      chunks.push(piece);
      currentLength += piece.length;
    }

    fullText = chunks.join('');
  }

  const previewTruncated = fullText.length > MAX_PREVIEW_CHARS;
  const previewText = previewTruncated ? fullText.slice(0, MAX_PREVIEW_CHARS) : fullText;

  return {
    fullText,
    previewText,
    previewTruncated,
    requestedCount,
    actualCount,
    cappedByLength,
    delimiter,
  };
}
