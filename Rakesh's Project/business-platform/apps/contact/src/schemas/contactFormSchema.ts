import type { FormSchema } from '@platform/form-kit';

export const contactFormSchema: FormSchema = {
  title: 'Add contact',
  submitLabel: 'Save',
  cancelLabel: 'Cancel',
  sections: [
    {
      title: 'Contact',
      fields: [
        {
          name: 'type',
          type: 'segmented',
          label: 'Type',
          options: [
            { value: 'company', label: 'Company' },
            { value: 'private', label: 'Private' },
          ],
        },
        {
          name: 'accountName',
          type: 'text',
          label: 'Company name',
          validation: { required: true, maxLength: 70 },
          visibleWhen: (values) => values.type === 'company',
        },
        {
          name: 'firstName',
          type: 'text',
          label: 'First name',
          validation: { required: true },
          visibleWhen: (values) => values.type === 'private',
        },
        {
          name: 'lastName',
          type: 'text',
          label: 'Last name',
          validation: { required: true },
          visibleWhen: (values) => values.type === 'private',
        },
        { name: 'phoneNumbers', type: 'custom', customType: 'phone-list', label: 'Phone numbers' },
        { name: 'emails', type: 'custom', customType: 'email-list', label: 'Email addresses' },
        { name: 'clientNumber', type: 'text', label: 'Client number' },
      ],
    },
    {
      title: 'Address',
      fields: [
        { name: 'address', type: 'text', label: 'Address' },
        { name: 'zipcode', type: 'text', label: 'Zipcode' },
        { name: 'city', type: 'text', label: 'City' },
        {
          name: 'country',
          type: 'select',
          label: 'Country',
          options: [
            { value: 'India', label: 'India' },
            { value: 'United States', label: 'United States' },
            { value: 'United Kingdom', label: 'United Kingdom' },
            { value: 'Netherlands', label: 'Netherlands' },
            { value: 'Germany', label: 'Germany' },
          ],
        },
      ],
    },
    {
      title: 'Sending',
      fields: [
        {
          name: 'deliveryMethod',
          type: 'segmented',
          label: 'Delivery method',
          options: [
            { value: 'email', label: 'Email' },
            { value: 'manual', label: 'Send manually' },
          ],
        },
        {
          name: 'ublInvoiceAttachment',
          type: 'checkbox',
          label: 'UBL invoice',
          checkboxLabel: 'Automatically add as attachment',
        },
        { name: 'attnForInvoices', type: 'text', label: 'Attn. for invoices' },
        {
          name: 'emailForInvoices',
          type: 'email',
          label: 'Email address for invoices',
          validation: {
            pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
            patternMessage: 'Enter a valid email address',
          },
        },
        {
          name: 'sameDataForQuotes',
          type: 'checkbox',
          label: 'Sending out quotes',
          checkboxLabel: 'Use the same data for quotes',
        },
      ],
    },
    {
      title: 'Payment',
      fields: [
        { name: 'iban', type: 'text', label: 'IBAN', placeholder: 'NL 91 ABNA 0417164300' },
        {
          name: 'collectedThroughDirectDebit',
          type: 'checkbox',
          label: 'Collected through direct debit',
          checkboxLabel: 'Automatically mark future purchase invoices to be paid through direct debit',
        },
        {
          name: 'trustedContact',
          type: 'checkbox',
          label: 'Trusted contact',
          checkboxLabel: 'Trusting a contact can be done when approving a payment.',
        },
      ],
    },
    {
      title: 'Workflow',
      fields: [
        {
          name: 'invoiceWorkflow',
          type: 'select',
          label: 'For invoices',
          options: [{ value: 'none', label: 'No workflow' }],
        },
        {
          name: 'quoteWorkflow',
          type: 'select',
          label: 'For quotes',
          options: [{ value: 'none', label: 'No workflow' }],
        },
      ],
    },
    {
      title: 'Custom fields',
      fields: [{ name: 'customFields', type: 'custom-fields', label: 'Custom fields' }],
    },
  ],
};
