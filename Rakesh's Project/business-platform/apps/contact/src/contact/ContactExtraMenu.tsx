import { useState } from 'react';
import { Button, Popover } from 'anexui';
import { ChevronDownIcon, ChevronUpIcon } from '../components/icons';

interface ContactExtraMenuProps {
  onDelete: () => void;
}

export function ContactExtraMenu({ onDelete }: ContactExtraMenuProps) {
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      align="start"
      content={
        <div className="ct-flex ct-w-44 ct-flex-col ct-py-1">
          <Button variant="ghost" size="sm" className="ct-justify-start" onClick={close}>
            Merge contacts
          </Button>
          <Button variant="ghost" size="sm" className="ct-justify-start" onClick={close}>
            Direct debit mandate
          </Button>
          <Button variant="ghost" size="sm" className="ct-justify-start" onClick={close}>
            View events
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="ct-justify-start"
            onClick={() => {
              close();
              onDelete();
            }}
          >
            Delete contact
          </Button>
          <Button variant="ghost" size="sm" className="ct-justify-start" onClick={close}>
            Archive contact
          </Button>
        </div>
      }
    >
      <Button variant="outline" onClick={() => setOpen((o) => !o)}>
        Extra {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
      </Button>
    </Popover>
  );
}
