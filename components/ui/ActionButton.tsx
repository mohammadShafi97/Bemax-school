"use client";

import Link from "next/link";

export interface ActionConfig {
  text: string;
  href?: string;
  onClick?: () => void;
}

interface ActionButtonProps {
  action: ActionConfig;
  className: string;
}

/**
 * Renders a primary/secondary CTA as a button when `onClick` is provided,
 * or as a Next.js Link when `href` is provided.
 */
export default function ActionButton({ action, className }: ActionButtonProps) {
  if (action.onClick || !action.href) {
    return (
      <button
        type="button"
        onClick={action.onClick}
        className={`${className} cursor-pointer`}
      >
        {action.text}
      </button>
    );
  }

  return (
    <Link href={action.href} className={className}>
      {action.text}
    </Link>
  );
}
