interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared heading primitive for section titles.
 */
export function SectionHeading({ children, className = '' }: SectionHeadingProps) {
  return <h2 className={className}>{children}</h2>;
}
