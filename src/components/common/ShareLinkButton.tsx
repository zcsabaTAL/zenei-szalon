import { useEffect, useRef, useState } from 'react';
import { Check, Link2 } from 'lucide-react';

export interface ShareLinkButtonProps {
  readonly url: string;
  readonly label?: string;
  readonly copiedLabel?: string;
  readonly testId?: string;
  readonly ariaLabel?: string;
  readonly className?: string;
}

const COPIED_RESET_MS = 2200;

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand below when Clipboard API is restricted.
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ShareLinkButton({
  url,
  label = 'Link másolása',
  copiedLabel = 'Link másolva!',
  testId,
  ariaLabel,
  className,
}: ShareLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, []);

  const handleClick = () => {
    void copyTextToClipboard(url).then((ok) => {
      if (!ok || !isMountedRef.current) {
        return;
      }
      setCopied(true);
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null;
        if (isMountedRef.current) {
          setCopied(false);
        }
      }, COPIED_RESET_MS);
    });
  };

  const buttonClasses = className
    ? `salon-btn share-link-btn ${className}`
    : 'salon-btn share-link-btn';

  return (
    <>
      <button
        type="button"
        data-testid={testId}
        data-copied={String(copied)}
        aria-label={ariaLabel}
        className={buttonClasses}
        onClick={handleClick}
      >
        {copied ? (
          <>
            <Check size={16} aria-hidden="true" />
            <span>{copiedLabel}</span>
          </>
        ) : (
          <>
            <Link2 size={16} aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ''}
      </span>
    </>
  );
}
