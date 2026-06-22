import type { Contact } from '../types';

export type ImportFileKind = 'csv' | 'vcard';

export const MAX_IMPORT_FILE_SIZE_BYTES = 10 * 1024 * 1024;

export function detectImportFileKind(fileName: string): ImportFileKind | undefined {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.csv')) return 'csv';
  if (lower.endsWith('.vcf') || lower.endsWith('.vcard')) return 'vcard';
  return undefined;
}

function parseCsv(content: string): Contact[] {
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const [firstLine] = lines;
  if (!firstLine) return [];

  const firstCells = firstLine.split(',').map((cell) => cell.trim().toLowerCase());
  const rows = firstCells[0] === 'name' || firstCells[0] === 'displayname' ? lines.slice(1) : lines;

  return rows.map((line) => {
    const [name, type] = line.split(',').map((cell) => cell.trim());
    return {
      id: crypto.randomUUID(),
      displayName: name || 'Imported contact',
      type: type?.toLowerCase() === 'private' ? 'private' : 'company',
    };
  });
}

function parseVCard(content: string): Contact[] {
  const blocks = content.split(/BEGIN:VCARD/i).slice(1);
  return blocks.map((block) => {
    const match = block.match(/FN:(.*)/i);
    return {
      id: crypto.randomUUID(),
      displayName: match?.[1]?.trim() || 'Imported contact',
      type: 'company',
    };
  });
}

export function parseContactsFile(content: string, kind: ImportFileKind): Contact[] {
  return kind === 'csv' ? parseCsv(content) : parseVCard(content);
}
