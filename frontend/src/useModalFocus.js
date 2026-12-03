import { useEffect, useRef } from 'react';

const focusable = [
  'button', 'input:not([type="hidden"])', 'select', 'textarea',
  'a[href]', 'summary', '[tabindex]', '[contenteditable="true"]',
].join(',');

function controlsOf(dialog) {
  return Array.from(dialog?.querySelectorAll(focusable) || []).filter(control =>
    !control.matches(':disabled') && control.tabIndex >= 0 &&
    !control.closest('[inert], [hidden], [aria-hidden="true"]') &&
    control.getClientRects().length > 0 &&
    window.getComputedStyle(control).visibility === 'visible'
  ).filter(control => {
    if (control.type !== 'radio' || !control.name) return true;
    const group = Array.from(dialog.querySelectorAll('input[type="radio"]')).filter(radio =>
      radio.name === control.name && radio.form === control.form && !radio.disabled &&
      radio.getClientRects().length > 0 && window.getComputedStyle(radio).visibility === 'visible'
    );
    return control === (group.find(radio => radio.checked) || group[0]);
  });
}

export default function useModalFocus(isOpen, onClose) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement;
    (controlsOf(dialog)[0] || dialog).focus({ preventScroll: true });
    return () => {
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  function onKeyDown(event) {
    if (event.key === 'Escape' && !event.defaultPrevented) {
      event.stopPropagation();
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== 'Tab' || event.defaultPrevented) return;

    const dialog = dialogRef.current;
    const controls = controlsOf(dialog);
    const first = controls[0];
    const last = controls.at(-1);
    if (!first) {
      event.preventDefault();
      dialog?.focus();
      return;
    }
    if (!controls.includes(document.activeElement) || (event.shiftKey ? document.activeElement === first : document.activeElement === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  return { ref: dialogRef, onKeyDown, tabIndex: -1 };
}
