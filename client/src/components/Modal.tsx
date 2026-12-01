import React, { useEffect, useId } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClass?: string;
  zIndexClass?: string;
  variant?: "default" | "crimson";
}

export function Modal({
  open,
  onClose,
  title,
  children,
  maxWidthClass = "max-w-md",
  zIndexClass = "z-[85]",
  variant = "default",
}: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed inset-0 ${zIndexClass} bg-black/80 flex items-center justify-center p-4`}
    >
      <div
        className={`rdr-panel ${
          variant === "crimson" ? "rdr-border-crimson" : "border border-[var(--border-rule)]"
        } rounded-lg ${maxWidthClass} w-full p-5 space-y-4 shadow-2xl`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-rule)] pb-2.5">
          <h2 id={titleId} className="font-editorial text-xl sm:text-2xl text-[var(--ink-primary)]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="p-1 rounded text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}