interface BackToContactsButtonProps {
  onClick: () => void;
}

export function BackToContactsButton({ onClick }: BackToContactsButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="ct-mb-3 ct-text-sm ct-font-medium ct-text-brand-600 hover:ct-underline"
    >
      ← Back to contacts
    </button>
  );
}
