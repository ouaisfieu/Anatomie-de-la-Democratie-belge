import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { glossaryTerms } from '../data/glossary';

interface Props {
  content: string;
  enableGlossary?: boolean;
  enableCriticalHighlight?: boolean;
  criticalKeywords?: string[];
}

const CRITICAL_WORDS = [
  'menace', 'scandale', 'corruption', 'violation', 'abus', 'danger',
  'declin', 'rupture', 'abdication', 'mepris', 'pillage', 'fraudul',
  'alarme', 'devoyer', 'effondrement', 'impunite', 'illegalite',
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isCritical(text: string, extraKeywords: string[] = []): boolean {
  const lower = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const allKeywords = [...CRITICAL_WORDS, ...extraKeywords];
  let count = 0;
  for (const kw of allKeywords) {
    if (lower.includes(kw)) count++;
  }
  return count >= 2;
}

function renderInline(text: string, enableGlossary: boolean): React.ReactNode[] {
  text = text.replace(/\\([.\-*_#|])/g, '$1');

  const parts: React.ReactNode[] = [];
  const regex = /(\*\*\*.*?\*\*\*|\*\*.*?\*\*|\*[^*]+?\*|\[([^\]]+)\]\(([^)]+)\)|`[^`]+`)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <React.Fragment key={`t${lastIndex}`}>
          {processGlossaryTerms(text.slice(lastIndex, match.index), enableGlossary, lastIndex)}
        </React.Fragment>
      );
    }

    const m = match[0];
    const key = `m${match.index}`;

    if (m.startsWith('***') && m.endsWith('***')) {
      parts.push(<strong key={key} className="font-semibold italic text-slate-100">{m.slice(3, -3)}</strong>);
    } else if (m.startsWith('**') && m.endsWith('**')) {
      const inner = m.slice(2, -2);
      parts.push(<strong key={key} className="font-semibold text-slate-100">{inner}</strong>);
    } else if (m.startsWith('*') && m.endsWith('*')) {
      parts.push(<em key={key} className="text-lilac-300/90">{m.slice(1, -1)}</em>);
    } else if (m.startsWith('[')) {
      const linkText = match[2];
      const url = match[3];
      parts.push(
        <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="text-sage-300 underline decoration-sage-300/30 underline-offset-2 hover:text-sage-400 hover:decoration-sage-400 transition-colors">
          {linkText}
        </a>
      );
    } else if (m.startsWith('`')) {
      parts.push(<code key={key} className="px-1.5 py-0.5 rounded bg-dark-500/60 text-sage-300 text-sm font-mono">{m.slice(1, -1)}</code>);
    }

    lastIndex = match.index + m.length;
  }

  if (lastIndex < text.length) {
    parts.push(
      <React.Fragment key={`t${lastIndex}`}>
        {processGlossaryTerms(text.slice(lastIndex), enableGlossary, lastIndex)}
      </React.Fragment>
    );
  }

  return parts;
}

const glossaryLookup = (() => {
  const entries: { lower: string; id: string; definition: string }[] = [];
  for (const term of glossaryTerms) {
    const lower = term.term.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (lower.length >= 6) {
      entries.push({ lower, id: term.id, definition: term.definition?.slice(0, 120) || '' });
    }
  }
  return entries.sort((a, b) => b.lower.length - a.lower.length);
})();

function processGlossaryTerms(text: string, enabled: boolean, baseKey: number): React.ReactNode[] {
  if (!enabled || !text.trim()) return [text];

  const normalized = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const matches: { start: number; end: number; id: string; definition: string }[] = [];
  const used = new Uint8Array(text.length);

  for (const entry of glossaryLookup) {
    let searchFrom = 0;
    while (searchFrom < normalized.length) {
      const pos = normalized.indexOf(entry.lower, searchFrom);
      if (pos === -1) break;
      const end = pos + entry.lower.length;
      let overlap = false;
      for (let k = pos; k < end; k++) {
        if (used[k]) { overlap = true; break; }
      }
      if (!overlap) {
        matches.push({ start: pos, end, id: entry.id, definition: entry.definition });
        for (let k = pos; k < end; k++) used[k] = 1;
      }
      searchFrom = end;
    }
  }

  if (matches.length === 0) return [text];

  matches.sort((a, b) => a.start - b.start);

  const results: React.ReactNode[] = [];
  let cursor = 0;

  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    if (m.start > cursor) {
      results.push(text.slice(cursor, m.start));
    }
    results.push(
      <Link
        key={`g${baseKey}-${i}`}
        to={`/glossaire#${m.id}`}
        className="text-sage-300/80 underline decoration-dotted decoration-sage-300/30 underline-offset-2 hover:text-sage-300 hover:decoration-sage-300/60 transition-colors"
        title={m.definition}
      >
        {text.slice(m.start, m.end)}
      </Link>
    );
    cursor = m.end;
  }

  if (cursor < text.length) {
    results.push(text.slice(cursor));
  }

  return results;
}

function parseTable(lines: string[]): React.ReactNode {
  const cleanCell = (cell: string) => cell.replace(/\\\-+/g, '').replace(/^[\s:]+|[\s:]+$/g, '').trim();
  const isHeader = (line: string) => /^[\s|:\-\\]+$/.test(line.replace(/\|/g, ''));

  const rows = lines
    .map(line => line.replace(/^\|/, '').replace(/\|$/, ''))
    .map(line => line.split('|').map(cleanCell));

  let headerRow: string[] | null = null;
  const bodyRows: string[][] = [];
  let headerSepFound = false;

  for (let i = 0; i < rows.length; i++) {
    const originalLine = lines[i].replace(/^\|/, '').replace(/\|$/, '');
    if (!headerSepFound && isHeader(originalLine)) {
      headerSepFound = true;
      headerRow = rows[i - 1] || rows[0];
      continue;
    }
    if (headerSepFound) {
      if (rows[i].some(c => c.length > 0)) {
        bodyRows.push(rows[i]);
      }
    }
  }

  if (!headerRow && rows.length > 0) {
    headerRow = rows[0];
    bodyRows.push(...rows.slice(1));
  }

  return (
    <div className="overflow-x-auto my-6 rounded-lg border border-dark-400/30">
      <table>
        {headerRow && (
          <thead>
            <tr>
              {headerRow.map((cell, i) => (
                <th key={i}>{renderInline(cell.replace(/\*\*/g, ''), false)}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {bodyRows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{renderInline(cell, false)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface Block {
  type: 'heading' | 'paragraph' | 'table' | 'list' | 'hr' | 'blockquote';
  content: string;
  lines?: string[];
  level?: number;
}

function parseContent(content: string): Block[] {
  const lines = content.split('\n');
  const blocks: Block[] = [];
  let buffer: string[] = [];
  let inTable = false;
  let inList = false;

  function flushBuffer() {
    if (buffer.length === 0) return;
    if (inTable) {
      blocks.push({ type: 'table', content: '', lines: [...buffer] });
    } else if (inList) {
      blocks.push({ type: 'list', content: buffer.join('\n'), lines: [...buffer] });
    } else {
      const text = buffer.join(' ').trim();
      if (text) {
        blocks.push({ type: 'paragraph', content: text });
      }
    }
    buffer = [];
    inTable = false;
    inList = false;
  }

  for (const line of lines) {
    const trimmed = line.trim();

    if (/^-{3,}$/.test(trimmed) || /^\*{3,}$/.test(trimmed)) {
      flushBuffer();
      blocks.push({ type: 'hr', content: '' });
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)/);
    if (headingMatch) {
      flushBuffer();
      blocks.push({
        type: 'heading',
        content: headingMatch[2].replace(/\\([.\-])/g, '$1'),
        level: headingMatch[1].length,
      });
      continue;
    }

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      if (!inTable) {
        flushBuffer();
        inTable = true;
      }
      buffer.push(trimmed);
      continue;
    }

    if (inTable && (!trimmed.startsWith('|') || !trimmed.endsWith('|'))) {
      flushBuffer();
    }

    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      if (!inList) {
        flushBuffer();
        inList = true;
      }
      buffer.push(trimmed);
      continue;
    }

    if (inList && trimmed && !/^\s*[-*]\s+/.test(line) && !/^\s*\d+\.\s+/.test(line)) {
      flushBuffer();
    }

    if (trimmed === '') {
      flushBuffer();
      continue;
    }

    buffer.push(trimmed);
  }

  flushBuffer();
  return blocks;
}

export function MarkdownRenderer({ content, enableGlossary = true, enableCriticalHighlight = true, criticalKeywords = [] }: Props) {
  const blocks = useMemo(() => content ? parseContent(content) : [], [content]);

  return (
    <div className="article-content">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'hr':
            return <hr key={i} />;

          case 'heading': {
            const id = slugify(block.content);
            const level = block.level || 2;
            const Tag = `h${Math.min(level, 4)}` as keyof JSX.IntrinsicElements;
            return (
              <Tag key={i} id={id} className="scroll-mt-20">
                {renderInline(block.content, false)}
              </Tag>
            );
          }

          case 'table':
            return <React.Fragment key={i}>{parseTable(block.lines || [])}</React.Fragment>;

          case 'list': {
            const items = (block.lines || []).map(l =>
              l.replace(/^\s*[-*]\s+/, '').replace(/^\s*\d+\.\s+/, '')
            );
            const isOrdered = (block.lines || [])[0]?.match(/^\s*\d+\.\s+/);
            const ListTag = isOrdered ? 'ol' : 'ul';
            return (
              <ListTag key={i} className={isOrdered ? 'list-decimal' : 'list-disc'}>
                {items.map((item, j) => (
                  <li key={j}>{renderInline(item, enableGlossary)}</li>
                ))}
              </ListTag>
            );
          }

          case 'paragraph': {
            const shouldHighlight = enableCriticalHighlight && isCritical(block.content, criticalKeywords);
            return (
              <p
                key={i}
                className={shouldHighlight ? 'critical-passage' : undefined}
              >
                {renderInline(block.content, enableGlossary)}
              </p>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}

export function extractHeadings(content: string): { id: string; text: string; level: number }[] {
  const headings: { id: string; text: string; level: number }[] = [];
  const lines = content.split('\n');

  for (const line of lines) {
    const match = line.trim().match(/^(#{1,6})\s+(.*)/);
    if (match) {
      const text = match[2].replace(/\\([.\-])/g, '$1').replace(/\*\*/g, '');
      headings.push({
        id: slugify(text),
        text,
        level: match[1].length,
      });
    }
  }

  return headings;
}
