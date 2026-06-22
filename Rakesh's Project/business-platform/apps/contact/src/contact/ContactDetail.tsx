import { useState } from "react";
import {
  Avatar,
  Button,
  Card,
  CardBody,
  EmptyState,
  Tab,
  TabList,
  TabPanel,
  Tabs,
} from "anexui";
import { BackToContactsButton } from "../components/BackToContactsButton";
import { CallIcon, EditIcon, EmailIcon, VCardIcon } from "../components/icons";
import MenuBar from "./MenuBar";
import { useContact } from "../context/ContactContext";

function DetailRow({
  label,
  value,
}: {
  label: string;
  value?: string | undefined;
}) {
  if (!value) return null;
  return (
    <div className="ct-grid-cols-[140px_1fr]">
      <dt className="ct-text-slate-500">{label}</dt>
      <dd className="ct-text-slate-900">{value}</dd>
    </div>
  );
}

export function ContactDetail() {
  const { selectedContact, goToList, goToAddPerson, goToEditPerson } =
    useContact();
  const [tab, setTab] = useState("feed");

  if (!selectedContact) return null;
  const contact = selectedContact;
  const onBack = goToList;
  const onAddPerson = goToAddPerson;

  const addressLines = [
    contact.address,
    [contact.zipcode, contact.city].filter(Boolean).join(" "),
    contact.country,
  ].filter((line): line is string => Boolean(line));

  return (
    <div className="ct-max-w-4xl">
      <BackToContactsButton onClick={onBack} />

      <MenuBar view="detail" />

      <div className="ct-grid ct-grid-cols-[260px_1fr] ct-gap-4">
        <Card>
          <CardBody>
            <div className="ct-mb-1 ct-flex ct-items-center ct-gap-3">
              <Avatar
                initials={
                  contact.displayName.trim().charAt(0).toUpperCase() || "?"
                }
                size="md"
              />
              <div>
                <p className="ct-text-base ct-font-semibold ct-text-slate-900">
                  {contact.displayName}
                </p>
                {contact.clientNumber && (
                  <p className="ct-text-xs ct-text-slate-500">
                    Client number: {contact.clientNumber}
                  </p>
                )}
              </div>
            </div>

            <div className="ct-my-3 ct-flex ct-gap-2">
              <Button variant="ghost" size="sm" aria-label="Call">
                <CallIcon />
              </Button>
              <Button variant="ghost" size="sm" aria-label="Email">
                <EmailIcon />
              </Button>
              <Button variant="ghost" size="sm" aria-label="vCard">
                <VCardIcon />
              </Button>
            </div>

            {contact.phoneNumbers && contact.phoneNumbers.length > 0 && (
              <div className="ct-border-t ct-border-slate-100 ct-py-3">
                <p className="ct-text-xs ct-text-slate-500">
                  {contact.phoneNumbers.length > 1
                    ? "Phone numbers"
                    : "Phone number"}
                </p>
                {contact.phoneNumbers.map((phoneNumber) => (
                  <p key={phoneNumber} className="ct-text-sm ct-text-slate-900">
                    {phoneNumber}
                  </p>
                ))}
              </div>
            )}

            {contact.emails && contact.emails.length > 0 && (
              <div className="ct-border-t ct-border-slate-100 ct-py-3">
                <p className="ct-text-xs ct-text-slate-500">
                  {contact.emails.length > 1
                    ? "Email addresses"
                    : "Email address"}
                </p>
                {contact.emails.map((email) => (
                  <p key={email} className="ct-text-sm ct-text-slate-900">
                    {email}
                  </p>
                ))}
              </div>
            )}

            {addressLines.length > 0 && (
              <div className="ct-border-t ct-border-slate-100 ct-py-3">
                <p className="ct-text-xs ct-text-slate-500">Address</p>
                {addressLines.map((line) => (
                  <p key={line} className="ct-text-sm ct-text-slate-900">
                    {line}
                  </p>
                ))}
              </div>
            )}

            {contact.type === "company" && (
              <div className="ct-border-t ct-border-slate-100 ct-py-3">
                <p className="ct-mb-2 ct-text-xs ct-text-slate-500">
                  Contact persons
                </p>
                <div className="ct-space-y-2">
                  {(contact.contactPersons ?? []).map((person) => (
                    <div
                      key={person.id}
                      className="ct-rounded-lg ct-border ct-border-slate-200 ct-p-3"
                    >
                      <div className="ct-flex ct-flex-col ct-items-start ct-justify-between ct-gap-2">
                        <div className="ct-flex ct-flex-row ct-justify-between">
                          <div>
                            <p className="ct-text-sm ct-font-medium ct-text-slate-900">
                              {person.firstName} {person.lastName}
                            </p>
                            {person.department && (
                              <p className="ct-text-xs ct-text-slate-500">
                                {person.department}
                              </p>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label="Edit"
                            onClick={() => goToEditPerson(person.id)}
                          >
                            <EditIcon />
                          </Button>
                        </div>

                        <div className="ct-flex ct-flex-row ct-justify-between">
                          {person.email && (
                            <>
                              <p className="ct-text-sm ct-text-slate-500">
                                {person.email}
                              </p>
                              <Button
                                variant="ghost"
                                size="sm"
                                aria-label="Email"
                              >
                                <EmailIcon />
                              </Button>
                            </>
                          )}
                        </div>

                        <div className="ct-flex ct-flex-row ct-justify-between">
                          {person.phoneNumber && (
                            <>
                              <p className="ct-text-sm ct-text-slate-500">
                                {person.phoneNumber}
                              </p>
                              <Button
                                variant="ghost"
                                size="sm"
                                aria-label="Call"
                              >
                                <CallIcon />
                              </Button>
                            </>
                          )}
                        </div>

                        {/* <div className="ct-flex ct-flex-col ct-gap-1">
                          <Button variant="ghost" size="sm" aria-label="Email">
                            <EmailIcon />
                          </Button>
                        </div> */}
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="ct-mt-2 ct-w-full"
                  onClick={onAddPerson}
                >
                  + Add contact person
                </Button>
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <Tabs activeId={tab} onChange={setTab}>
              <TabList>
                <Tab id="feed">Feed</Tab>
                <Tab id="details">Details</Tab>
                <Tab id="tasks">Tasks and notes</Tab>
              </TabList>

              <div className="ct-flex ct-min-h-[240px] ct-items-center ct-justify-center ct-p-6 ct-text-center">
                <TabPanel id="feed">
                  <EmptyState title="There are no financial facts yet" />
                </TabPanel>
                <TabPanel id="details">
                  <dl className="ct-w-full ct-space-y-2 ct-text-left ct-text-sm">
                    <DetailRow
                      label="Type"
                      value={contact.type === "company" ? "Company" : "Private"}
                    />
                    <DetailRow
                      label="Account name"
                      value={contact.accountName}
                    />
                    <DetailRow label="First name" value={contact.firstName} />
                    <DetailRow label="Last name" value={contact.lastName} />
                    <DetailRow
                      label="Client number"
                      value={contact.clientNumber}
                    />
                    <DetailRow
                      label="Phone numbers"
                      value={contact.phoneNumbers?.join(", ")}
                    />
                    <DetailRow label="Address" value={contact.address} />
                    <DetailRow label="City" value={contact.city} />
                    <DetailRow label="Zipcode" value={contact.zipcode} />
                    <DetailRow label="Country" value={contact.country} />
                    <DetailRow
                      label="Email addresses"
                      value={contact.emails?.join(", ")}
                    />
                    <DetailRow
                      label="Invoice email"
                      value={contact.invoiceEmail}
                    />
                  </dl>
                </TabPanel>
                <TabPanel id="tasks">
                  <EmptyState title="No tasks or notes yet." />
                </TabPanel>
              </div>
            </Tabs>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
