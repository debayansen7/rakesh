import { Button, SearchInput } from "anexui";
import { ContactExportMenu } from "./ContactExportMenu";
import { ContactExtraMenu } from "./ContactExtraMenu";
import { ContactImportPanel } from "./ContactImportPanel";
import { useContact } from "../context/ContactContext";
import { ChevronDownIcon } from "../components/icons";

interface MenuBarProps {
  view?: "list" | "detail";
}

function ListMenuBar() {
  const { query, setQuery, contacts, importContacts, goToAdd } = useContact();

  return (
    <div className="ct-mb-3 ct-flex ct-flex-wrap ct-items-center ct-gap-2">
      <Button variant="outline">
        Contacts
        <ChevronDownIcon />
      </Button>
      <SearchInput
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onClear={() => setQuery("")}
        placeholder="Search for contacts or companies"
        className="ct-flex-1"
      />
      <ContactExportMenu contacts={contacts} />
      <ContactImportPanel onImport={importContacts} />
      <Button variant="primary" onClick={goToAdd}>
        Add
      </Button>
    </div>
  );
}

function DetailMenuBar() {
  const { selectedContact, contacts, goToEdit, deleteContact } = useContact();

  return (
    <div className="ct-mb-3 ct-flex ct-items-center ct-justify-between">
      <h1 className="ct-text-lg ct-font-semibold ct-text-slate-900">
        Contact
      </h1>
      <div className="ct-flex ct-items-center ct-gap-2">
        <Button variant="outline" onClick={goToEdit}>
          Edit
        </Button>
        <ContactExportMenu contacts={contacts} />
        <ContactExtraMenu
          onDelete={() =>
            selectedContact && deleteContact(selectedContact.id)
          }
        />
        <Button variant="primary">
          Add <ChevronDownIcon />
        </Button>
      </div>
    </div>
  );
}

function MenuBar({ view = "list" }: MenuBarProps) {
  return view === "detail" ? <DetailMenuBar /> : <ListMenuBar />;
}

export default MenuBar;
