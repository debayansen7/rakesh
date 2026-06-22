import { useState } from 'react';
import { Button, Popover } from 'anexui';
import type { Contact } from '../types';
import { contactsToCsv, contactsToVCard, downloadFile } from '../utils/contactsExport';
import { ChevronDownIcon, ChevronUpIcon } from '../components/icons';

interface ContactExportMenuProps {
  contacts: Contact[];
}

export function ContactExportMenu({ contacts }: ContactExportMenuProps) {
  const [open, setOpen] = useState(false);

  function handleExport(format: 'excel' | 'vcard') {
    setOpen(false);
    if (format === 'excel') {
      downloadFile('contacts.csv', contactsToCsv(contacts), 'text/csv');
    } else {
      downloadFile('contacts.vcf', contactsToVCard(contacts), 'text/vcard');
    }
  }

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      align="start"
      content={
        <div className="ct-flex ct-w-36 ct-flex-col ct-py-1">
          <Button variant="ghost" size="sm" className="ct-justify-start" onClick={() => handleExport('excel')}>
            Excel (.csv)
          </Button>
          <Button variant="ghost" size="sm" className="ct-justify-start" onClick={() => handleExport('vcard')}>
            vCard (.vcf)
          </Button>
        </div>
      }
    >
      <Button variant="outline" onClick={() => setOpen((o) => !o)}>
        Export {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
      </Button>
    </Popover>
  );
}
