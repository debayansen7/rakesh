export interface ContactPerson {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  email?: string;
  department?: string;
}

export interface Contact {
  id: string;
  displayName: string;
  type: 'company' | 'private';
  firstName?: string;
  lastName?: string;
  accountName?: string;
  clientNumber?: string;
  phoneNumbers?: string[];
  address?: string;
  zipcode?: string;
  city?: string;
  country?: string;
  emails?: string[];
  invoiceEmail?: string;
  contactPersons?: ContactPerson[];
}
