import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { FormValues } from "@platform/form-kit";
import type { Contact, ContactPerson } from "../types";
import { initialContacts } from "../data/contactsData";

export type View =
  | "list"
  | "add"
  | "edit"
  | "detail"
  | "addPerson"
  | "editPerson";

interface ContactContextValue {
  contacts: Contact[];
  view: View;
  query: string;
  setQuery: (query: string) => void;
  selectedContact: Contact | undefined;

  goToList: () => void;
  goToAdd: () => void;
  goToDetail: () => void;
  goToEdit: () => void;
  goToAddPerson: () => void;
  goToEditPerson: (personId: string) => void;
  selectContact: (contactId: string) => void;
  selectedPerson: ContactPerson | undefined;

  addContact: (values: FormValues) => void;
  updateContact: (values: FormValues) => void;
  deleteContact: (contactId: string) => void;
  importContacts: (imported: Contact[]) => void;
  addPersonToContact: (values: FormValues) => void;
  updatePersonInContact: (values: FormValues) => void;
}

const ContactContext = createContext<ContactContextValue | undefined>(
  undefined,
);

function stringField(values: FormValues, key: string): string | undefined {
  const raw = values[key];
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  return trimmed || undefined;
}

function stringListField(values: FormValues, key: string): string[] | undefined {
  const raw = values[key];
  if (!Array.isArray(raw)) return undefined;
  const cleaned = raw.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  return cleaned.length > 0 ? cleaned : undefined;
}

function contactFromFormValues(
  values: FormValues,
  id: string = crypto.randomUUID(),
): Contact {
  const accountName = stringField(values, "accountName");
  const firstName = stringField(values, "firstName");
  const lastName = stringField(values, "lastName");
  const clientNumber = stringField(values, "clientNumber");
  const phoneNumbers = stringListField(values, "phoneNumbers");
  const address = stringField(values, "address");
  const zipcode = stringField(values, "zipcode");
  const city = stringField(values, "city");
  const country = stringField(values, "country");
  const emails = stringListField(values, "emails");
  const invoiceEmail = stringField(values, "emailForInvoices");

  const isCompany = values.type === "company";
  const displayName =
    (isCompany && accountName) ||
    [firstName, lastName].filter(Boolean).join(" ");

  return {
    id,
    displayName: displayName || "New contact",
    type: isCompany ? "company" : "private",
    ...(accountName ? { accountName } : {}),
    ...(firstName ? { firstName } : {}),
    ...(lastName ? { lastName } : {}),
    ...(clientNumber ? { clientNumber } : {}),
    ...(phoneNumbers ? { phoneNumbers } : {}),
    ...(address ? { address } : {}),
    ...(zipcode ? { zipcode } : {}),
    ...(city ? { city } : {}),
    ...(country ? { country } : {}),
    ...(emails ? { emails } : {}),
    ...(invoiceEmail ? { invoiceEmail } : {}),
  };
}

export function initialValuesFromContact(contact: Contact): FormValues {
  return {
    type: contact.type,
    ...(contact.accountName ? { accountName: contact.accountName } : {}),
    ...(contact.firstName ? { firstName: contact.firstName } : {}),
    ...(contact.lastName ? { lastName: contact.lastName } : {}),
    ...(contact.clientNumber ? { clientNumber: contact.clientNumber } : {}),
    ...(contact.phoneNumbers ? { phoneNumbers: contact.phoneNumbers } : {}),
    ...(contact.address ? { address: contact.address } : {}),
    ...(contact.zipcode ? { zipcode: contact.zipcode } : {}),
    ...(contact.city ? { city: contact.city } : {}),
    ...(contact.country ? { country: contact.country } : {}),
    ...(contact.emails ? { emails: contact.emails } : {}),
    ...(contact.invoiceEmail ? { emailForInvoices: contact.invoiceEmail } : {}),
  };
}

function contactPersonFromFormValues(
  values: FormValues,
  id: string = crypto.randomUUID(),
): ContactPerson {
  const phoneNumber = stringField(values, "phoneNumber");
  const email = stringField(values, "email");
  const department = stringField(values, "department");

  return {
    id,
    firstName: stringField(values, "firstName") ?? "",
    lastName: stringField(values, "lastName") ?? "",
    ...(phoneNumber ? { phoneNumber } : {}),
    ...(email ? { email } : {}),
    ...(department ? { department } : {}),
  };
}

export function initialValuesFromPerson(person: ContactPerson): FormValues {
  return {
    firstName: person.firstName,
    lastName: person.lastName,
    ...(person.phoneNumber ? { phoneNumber: person.phoneNumber } : {}),
    ...(person.email ? { email: person.email } : {}),
    ...(person.department ? { department: person.department } : {}),
  };
}

export function ContactProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View>("list");
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [selectedContactId, setSelectedContactId] = useState<
    string | undefined
  >(undefined);
  const [selectedPersonId, setSelectedPersonId] = useState<
    string | undefined
  >(undefined);
  const [query, setQuery] = useState("");

  const selectedContact = contacts.find(
    (contact) => contact.id === selectedContactId,
  );
  const selectedPerson = selectedContact?.contactPersons?.find(
    (person) => person.id === selectedPersonId,
  );

  const value: ContactContextValue = useMemo(
    () => ({
      contacts,
      view,
      query,
      setQuery,
      selectedContact,
      selectedPerson,

      goToList: () => setView("list"),
      goToAdd: () => setView("add"),
      goToDetail: () => setView("detail"),
      goToEdit: () => setView("edit"),
      goToAddPerson: () => {
        setSelectedPersonId(undefined);
        setView("addPerson");
      },
      goToEditPerson: (personId: string) => {
        setSelectedPersonId(personId);
        setView("editPerson");
      },
      selectContact: (contactId: string) => {
        setSelectedContactId(contactId);
        setView("detail");
      },

      addContact: (values: FormValues) => {
        setContacts((prev) => [...prev, contactFromFormValues(values)]);
        setView("list");
      },
      updateContact: (values: FormValues) => {
        if (!selectedContact) return;
        const updated = contactFromFormValues(values, selectedContact.id);
        setContacts((prev) =>
          prev.map((contact) =>
            contact.id === updated.id ? updated : contact,
          ),
        );
        setView("detail");
      },
      deleteContact: (contactId: string) => {
        setContacts((prev) =>
          prev.filter((contact) => contact.id !== contactId),
        );
        if (contactId === selectedContactId) {
          setSelectedContactId(undefined);
          setView("list");
        }
      },
      importContacts: (imported: Contact[]) => {
        setContacts((prev) => [...prev, ...imported]);
      },
      addPersonToContact: (values: FormValues) => {
        if (!selectedContact) return;
        const person = contactPersonFromFormValues(values);
        setContacts((prev) =>
          prev.map((contact) =>
            contact.id === selectedContact.id
              ? {
                  ...contact,
                  contactPersons: [...(contact.contactPersons ?? []), person],
                }
              : contact,
          ),
        );
        setView("detail");
      },
      updatePersonInContact: (values: FormValues) => {
        if (!selectedContact || !selectedPerson) return;
        const updatedPerson = contactPersonFromFormValues(
          values,
          selectedPerson.id,
        );
        setContacts((prev) =>
          prev.map((contact) =>
            contact.id === selectedContact.id
              ? {
                  ...contact,
                  contactPersons: (contact.contactPersons ?? []).map(
                    (person) =>
                      person.id === updatedPerson.id ? updatedPerson : person,
                  ),
                }
              : contact,
          ),
        );
        setView("detail");
      },
    }),
    [
      contacts,
      view,
      query,
      selectedContact,
      selectedContactId,
      selectedPerson,
    ],
  );

  return (
    <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
  );
}

export function useContact(): ContactContextValue {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error("useContact must be used within a ContactProvider");
  }
  return context;
}
