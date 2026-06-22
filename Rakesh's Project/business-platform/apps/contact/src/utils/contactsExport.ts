import type { Contact } from '../types';

export function downloadFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function contactsToCsv(contacts: Contact[]): string {
  const rows = contacts.map((contact) => `${contact.displayName},${contact.type}`);
  return ['Name,Type', ...rows].join('\n');
}

export function contactsToVCard(contacts: Contact[]): string {
  return contacts
    .map((contact) => `BEGIN:VCARD\nVERSION:3.0\nFN:${contact.displayName}\nEND:VCARD`)
    .join('\n');
}
