import Link from "next/link";
import { Download, ExternalLink, LucideIcon } from "lucide-react";

const baseBtnStyles =
  "flex justify-center items-center text-card text-base font-semibold text-nowrap rounded-xl hover:scale-105 transition-transform duration-300";

export const LinkBtn = ({
  href,
  onClick,
  label,
  className = "",
  Icon,
}: {
  href: string;
  onClick?: (e: React.MouseEvent) => void;
  label: string;
  className?: string;
  Icon: LucideIcon;
}) => {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${baseBtnStyles} gap-4 px-10 py-3 ${className}`}
    >
      {label}
      <Icon className="size-[1.2em]" />
    </Link>
  );
};

export const DownloadBtn = ({
  href,
  label,
  hideLabel = false,
  className = "",
}: {
  href: string;
  label: string;
  hideLabel?: boolean;
  className?: string;
}) => {
  const responsiveStyles = hideLabel
    ? "p-2 md:px-10 md:py-3 md:gap-4"
    : "px-10 py-3 gap-4";

  return (
    <Link
      href={href}
      download
      className={`${baseBtnStyles} ${responsiveStyles} ${className}`}
    >
      <span className={hideLabel ? "sr-only md:not-sr-only" : undefined}>
        {label}
      </span>
      <Download className="size-[1.2em]" />
    </Link>
  );
};

const exportLinkStyles =
  "flex justify-between items-center text-sm font-semibold rounded-xl px-6 py-3 text-center hover:scale-105 transition-transform duration-300";

export const ExternalLinkBtn = ({
  label,
  href,
  className,
}: {
  label: string;
  href: string;
  className: string;
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${exportLinkStyles} ${className}`}
    >
      {label} <ExternalLink className="size-[1.2em]" />
    </a>
  );
};
