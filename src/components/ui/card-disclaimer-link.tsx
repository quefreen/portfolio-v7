"use client";

/**
 * A real link rendered inside a card that's itself wrapped in a `<Link>` —
 * nesting an `<a>` inside another `<a>` is invalid HTML and breaks the
 * outer card's own navigation. This renders as a `<span>` styled like a
 * link and stops the click from reaching (and triggering) the outer Link.
 */
export function CardDisclaimerLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <span
      role="link"
      tabIndex={0}
      // Text color settles first; the underline solidifies a beat behind it
      // instead of both arriving in lockstep — same staggered-hover pattern
      // as copy-email-button.tsx / selected-work-card.tsx.
      className="cursor-pointer underline decoration-current/50 underline-offset-2 hover:text-foreground hover:decoration-current [transition:color_300ms_var(--ease-signature),text-decoration-color_300ms_var(--ease-signature)_60ms]"
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        window.open(href, "_blank", "noopener,noreferrer");
      }}
    >
      {children}
    </span>
  );
}
