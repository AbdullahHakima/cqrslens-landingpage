import { useEffect, useRef, useState } from 'react';

type CopyStatus = 'idle' | 'copied' | 'error';

async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall through to the selection-based fallback when permission is denied.
    }
  }

  const previous = document.activeElement;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '0';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    if (!document.execCommand('copy')) {
      throw new Error('Copy command was rejected');
    }
  } finally {
    textarea.remove();
    if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
  }
}

export function useCopy(text: string) {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timer = useRef(0);
  const sequence = useRef(0);

  useEffect(() => {
    setStatus('idle');
    return () => {
      sequence.current++;
      window.clearTimeout(timer.current);
    };
  }, [text]);

  const copy = async () => {
    const id = ++sequence.current;
    window.clearTimeout(timer.current);
    let result: CopyStatus = 'copied';
    try {
      await copyText(text);
    } catch {
      result = 'error';
    }
    if (sequence.current !== id) return;
    setStatus(result);
    timer.current = window.setTimeout(() => setStatus('idle'), result === 'error' ? 4200 : 2000);
  };
  return [status, copy] as const;
}
