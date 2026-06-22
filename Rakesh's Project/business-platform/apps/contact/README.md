# Contact module

Module Federation remote for contact management, mounted into `apps/host` via `ContactModule.tsx` (`mount`/`unmount`). UI is built on the `anexui` component library (npm package, v1.1.1).

## Structure

```
src/
  ContactModule.tsx        # Module Federation entry point (mount/unmount), imports anexui/styles
  main.tsx                 # standalone dev entry
  types.ts                 # Contact, ContactPerson
  contact/
    ContactApp.tsx         # view state machine: list|add|edit|detail|addPerson|editPerson
    ContactList.tsx        # list view (Card/Avatar/SearchInput/EmptyState/Button)
    ContactDetail.tsx      # detail view: contact card + contact persons + Feed/Details/Tasks tabs
    ContactExportMenu.tsx  # Popover+Button export menu
    ContactImportPanel.tsx # FileUpload+Button import panel
    ContactExtraMenu.tsx
    MenuBar.tsx
  context/
    ContactContext.tsx     # contact + contact-person CRUD, view navigation
  schemas/
    contactFormSchema.ts
    contactPersonFormSchema.ts
  components/
    BackToContactsButton.tsx
    ErrorBoundary.tsx
    RepeatableTextField.tsx  # custom FormGenerator renderers for phone/email lists
    icons.tsx
  data/
    contactsData.ts
  utils/
    contactsExport.ts
    contactsImport.ts
```

## Conventions

- Forms are driven by `@platform/form-kit`'s `FormGenerator` against schemas in `schemas/`, not hand-rolled form markup.
- All visual primitives (Card, Avatar, Button, Tabs, EmptyState, Popover, FileUpload, SearchInput) come from `anexui` — don't reintroduce hand-rolled equivalents.
- `anexui/styles` must be imported in `ContactModule.tsx` (the federated entry point), not just `main.tsx`, since `apps/host` only ever calls `ContactModule.mount()`.
- Contact persons (`ContactPerson` in `types.ts`) are a company-only sub-feature: add/edit go through the `addPerson`/`editPerson` views and `addPersonToContact`/`updatePersonInContact` in `ContactContext`.

## Dev

```
bun run dev       # vite dev server, default port 5001
bunx tsc --noEmit # typecheck
```

Stop the dev server (kill the `vite` node process) when done — don't leave it running between sessions.
