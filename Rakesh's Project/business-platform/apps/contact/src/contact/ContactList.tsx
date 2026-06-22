import { Fragment, useMemo, useState } from "react";
import {
  Avatar,
  Button,
  EmptyState,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
} from "anexui";
import MenuBar from "./MenuBar";
import { useContact } from "../context/ContactContext";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  ContactTypeIcon,
  DeleteIcon,
  ViewIcon,
} from "../components/icons";

type SortKey = "name" | "type";
type SortDirection = "asc" | "desc";
interface SortConfig {
  key: SortKey;
  direction: SortDirection;
}

function initialOf(name: string): string {
  return name.trim().charAt(0).toUpperCase() || "?";
}

export function ContactList() {
  const { contacts, query, selectContact, deleteContact } = useContact();
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<SortConfig>({ key: "name", direction: "asc" });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q
      ? contacts.filter((contact) =>
          contact.displayName.toLowerCase().includes(q),
        )
      : contacts;

    const sorted = [...base].sort((a, b) => {
      const left = sort.key === "name" ? a.displayName.toLowerCase() : a.type;
      const right = sort.key === "name" ? b.displayName.toLowerCase() : b.type;
      return left.localeCompare(right);
    });
    return sort.direction === "asc" ? sorted : sorted.reverse();
  }, [contacts, query, sort]);

  function toggleExpanded(contactId: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.has(contactId) ? next.delete(contactId) : next.add(contactId);
      return next;
    });
  }

  function toggleSort(key: SortKey) {
    setSort((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" },
    );
  }

  function SortableHeader({ sortKey, label }: { sortKey: SortKey; label: string }) {
    const isActive = sort.key === sortKey;
    return (
      <TableHeader>
        <button
          type="button"
          onClick={() => toggleSort(sortKey)}
          className="ct-flex ct-items-center ct-gap-1 ct-font-medium"
        >
          {label}
          <span className={isActive ? "ct-text-slate-700" : "ct-text-slate-300"}>
            {isActive && sort.direction === "desc" ? (
              <ChevronDownIcon size={14} />
            ) : (
              <ChevronUpIcon size={14} />
            )}
          </span>
        </button>
      </TableHeader>
    );
  }

  const contactTableArea = () => (
    <Table>
      <TableHead>
        <TableRow>
          <SortableHeader sortKey="name" label="Name" />
          <SortableHeader sortKey="type" label="Type" />
          <TableHeader>Phone Number</TableHeader>
          <TableHeader>Email</TableHeader>
          <TableHeader>Action</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {filtered.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5}>
              <EmptyState title="No contacts found." />
            </TableCell>
          </TableRow>
        ) : (
          filtered.map((contact) => {
            const persons = contact.contactPersons ?? [];
            const hasPersons = contact.type === "company" && persons.length > 0;
            const isExpanded = hasPersons && expandedIds.has(contact.id);

            return (
              <Fragment key={contact.id}>
                <TableRow>
                  <TableCell>
                    <div className="ct-flex ct-items-center ct-gap-3">
                      <Avatar initials={initialOf(contact.displayName)} size="sm" />
                      <span className="ct-text-sm ct-text-slate-900">
                        {contact.displayName}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <ContactTypeIcon type={contact.type} />
                  </TableCell>
                  <TableCell>{contact.phoneNumbers?.join(", ") || "—"}</TableCell>
                  <TableCell>{contact.emails?.join(", ") || "—"}</TableCell>
                  <TableCell>
                    <div className="ct-flex ct-items-center ct-gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label="View"
                        onClick={() => selectContact(contact.id)}
                      >
                        <ViewIcon />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label="Delete"
                        onClick={() => deleteContact(contact.id)}
                      >
                        <DeleteIcon />
                      </Button>
                      {hasPersons && (
                        <button
                          type="button"
                          aria-label={isExpanded ? "Collapse" : "Expand"}
                          aria-expanded={isExpanded}
                          onClick={() => toggleExpanded(contact.id)}
                          className="ct-text-slate-500 hover:ct-text-slate-700"
                        >
                          {isExpanded ? <ChevronDownIcon /> : <ChevronRightIcon />}
                        </button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
                {isExpanded &&
                  persons.map((person) => (
                    <TableRow key={person.id}>
                      <TableCell>
                        <div className="ct-flex ct-items-center ct-gap-3 ct-pl-8">
                          <Avatar
                            initials={initialOf(`${person.firstName} ${person.lastName}`)}
                            size="sm"
                          />
                          <div>
                            <span className="ct-text-sm ct-text-slate-900">
                              {person.firstName} {person.lastName}
                            </span>
                            {person.department && (
                              <span className="ct-ml-2 ct-text-xs ct-text-slate-500">
                                {person.department}
                              </span>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <ContactTypeIcon type="private" />
                      </TableCell>
                      <TableCell>{person.phoneNumber ?? "—"}</TableCell>
                      <TableCell>{person.email ?? "—"}</TableCell>
                      <TableCell>—</TableCell>
                    </TableRow>
                  ))}
              </Fragment>
            );
          })
        )}
      </TableBody>
    </Table>
  );

  return (
    <div className="ct-max-w-4xl">
      <MenuBar />
      {contactTableArea()}
    </div>
  );
}
