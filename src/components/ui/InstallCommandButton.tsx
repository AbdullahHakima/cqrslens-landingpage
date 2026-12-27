import { useCopy } from '../../hooks/useCopy';
import React from 'react';
import { BRAND } from '../../config/brand';
import { CopyIcon, CheckIcon } from './Icons';

interface InstallCommandButtonProps {
  command?: string;
  inverse?: boolean;
  onHoverChange?: (hovering: boolean) => void;
}

export const InstallCommandButton: React.FC<InstallCommandButtonProps> = ({
  command = BRAND.installCommand,
  inverse = false,
  onHoverChange,
}) => {
  const [status, handleCopy] = useCopy(command);

  return (
    <button
      type="button"
      onClick={handleCopy}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      onFocus={() => onHoverChange?.(true)}
      onBlur={() => onHoverChange?.(false)}
      aria-label={`Copy install command: ${command}`}
      className={`install-command group relative inline-flex min-h-[44px] max-w-full cursor-pointer items-center gap-2.5 rounded-[4px] border px-3 py-2 text-left font-editorial-mono text-xs leading-snug transition-[border-color,background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.985] sm:gap-3 sm:px-3.5 sm:text-[0.8125rem] ${
        inverse
          ? 'border-[var(--color-border-inverse-strong)] bg-[var(--color-bg-inverse-elevated)] text-[var(--color-text-on-inverse)] hover:border-[var(--color-text-on-inverse-muted)]'
          : 'border-[var(--color-border-strong)] bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)] hover:border-[var(--color-text-secondary)]'
      }`}
    >
      <span
        aria-hidden="true"
        className={
          inverse
            ? 'select-none text-[var(--color-text-on-inverse-muted)]'
            : 'select-none text-[var(--color-text-muted)]'
        }
      >
        $
      </span>
      <code className="min-w-0 break-words font-editorial-mono">
        {command}
      </code>
      <span className="ml-auto shrink-0 text-[var(--color-text-secondary)]">
        {status === 'copied' ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
      </span>
      <span role="status" className="copy-confirmation">
        {status === 'error' ? 'Copy failed. Select the command to copy it.' : status === 'copied' ? 'Copied' : ''}
      </span>
    </button>
  );
};
