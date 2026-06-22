import { useState } from 'react';
import { Button, FileUpload } from 'anexui';
import type { Contact } from '../types';
import { detectImportFileKind, MAX_IMPORT_FILE_SIZE_BYTES, parseContactsFile } from '../utils/contactsImport';
import { ChevronDownIcon, ChevronUpIcon } from '../components/icons';

interface ContactImportPanelProps {
  onImport: (contacts: Contact[]) => void;
}

export function ContactImportPanel({ onImport }: ContactImportPanelProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);

  function handleFiles(files: File[]) {
    const file = files[0];
    if (!file) return;

    const kind = detectImportFileKind(file.name);
    if (!kind) {
      setError('Only CSV or vCard files are supported.');
      return;
    }

    setError(undefined);
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      onImport(parseContactsFile(content, kind));
      setOpen(false);
    };
    reader.onerror = () => setError('Could not read the file.');
    reader.readAsText(file);
  }

  return (
    <>
      <Button variant="outline" onClick={() => setOpen((o) => !o)}>
        Import {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
      </Button>

      {open && (
        <div className="ct-order-last ct-w-full">
          <FileUpload
            accept=".csv,.vcf,.vcard"
            maxSize={MAX_IMPORT_FILE_SIZE_BYTES}
            onChange={handleFiles}
            label="Drag a file with contacts (CSV or vCard) onto this field or select a file"
            hint="Maximum of 10 MB is allowed"
          />
          {error && <p className="ct-mt-1 ct-text-xs ct-text-red-600">{error}</p>}
        </div>
      )}
    </>
  );
}
