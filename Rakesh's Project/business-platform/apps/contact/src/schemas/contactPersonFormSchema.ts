import type { FormSchema } from '@platform/form-kit';

export const contactPersonFormSchema: FormSchema = {
  title: 'Add contact person',
  submitLabel: 'Save',
  cancelLabel: 'Cancel',
  sections: [
    {
      title: 'Contact person',
      fields: [
        { name: 'firstName', type: 'text', label: 'Firstname', validation: { required: true } },
        { name: 'lastName', type: 'text', label: 'Lastname', validation: { required: true } },
        { name: 'phoneNumber', type: 'text', label: 'Phone number' },
        {
          name: 'email',
          type: 'email',
          label: 'Email address',
          validation: {
            pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
            patternMessage: 'Enter a valid email address',
          },
        },
        { name: 'department', type: 'text', label: 'Department' },
      ],
    },
  ],
};
