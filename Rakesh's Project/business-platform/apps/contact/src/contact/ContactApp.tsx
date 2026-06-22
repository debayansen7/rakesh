import type { ModuleProps } from "@platform/module-contracts";
import { FormGenerator } from "@platform/form-kit";
import { contactFormSchema } from "../schemas/contactFormSchema";
import { contactPersonFormSchema } from "../schemas/contactPersonFormSchema";
import { ContactList } from "./ContactList";
import { ContactDetail } from "./ContactDetail";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { EmailListRenderer, PhoneListRenderer } from "../components/RepeatableTextField";
import {
  ContactProvider,
  initialValuesFromContact,
  initialValuesFromPerson,
  useContact,
} from "../context/ContactContext";

interface ContactAppProps {
  moduleProps: ModuleProps;
}

const contactCustomRenderers = {
  "phone-list": PhoneListRenderer,
  "email-list": EmailListRenderer,
};

function ContactAppContent() {
  const {
    view,
    selectedContact,
    selectedPerson,
    addContact,
    updateContact,
    addPersonToContact,
    updatePersonInContact,
    goToList,
    goToDetail,
  } = useContact();

  return (
    <div id="contact-module" className="ct-mx-10 ct-my-5">
      {view === "add" && (
        <FormGenerator
          schema={contactFormSchema}
          customRenderers={contactCustomRenderers}
          onSubmit={addContact}
          onCancel={goToList}
        />
      )}
      {view === "edit" && selectedContact && (
        <FormGenerator
          schema={{ ...contactFormSchema, title: "Edit contact" }}
          initialValues={initialValuesFromContact(selectedContact)}
          customRenderers={contactCustomRenderers}
          onSubmit={updateContact}
          onCancel={goToDetail}
        />
      )}
      {view === "addPerson" && selectedContact && (
        <FormGenerator
          schema={contactPersonFormSchema}
          onSubmit={addPersonToContact}
          onCancel={goToDetail}
        />
      )}
      {view === "editPerson" && selectedContact && selectedPerson && (
        <FormGenerator
          schema={{ ...contactPersonFormSchema, title: "Edit contact person" }}
          initialValues={initialValuesFromPerson(selectedPerson)}
          onSubmit={updatePersonInContact}
          onCancel={goToDetail}
        />
      )}
      {view === "detail" && selectedContact && <ContactDetail />}
      {view === "list" && <ContactList />}
    </div>
  );
}

export function ContactApp({ moduleProps }: ContactAppProps) {
  void moduleProps;
  return (
    <ErrorBoundary>
      <ContactProvider>
        <ContactAppContent />
      </ContactProvider>
    </ErrorBoundary>
  );
}
