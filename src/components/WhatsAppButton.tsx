import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost" | "outline-dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2";

const variants = {
  primary:
    "bg-[#2563EB] text-white shadow-[0_10px_28px_-10px_rgba(37,99,235,0.55)] hover:bg-[#1D4ED8]",
  secondary:
    "bg-white text-[#0F172A] border border-[#DCE5F2] hover:bg-slate-50 hover:border-[#2563EB]/40",
  whatsapp:
    "bg-[#15803D] text-white shadow-[0_10px_28px_-10px_rgba(22,163,74,0.5)] hover:bg-[#166534]",
  ghost:
    "text-[#0F172A] hover:bg-slate-100 border border-transparent hover:border-[#DCE5F2]",
  "outline-dark":
    "bg-white/10 text-white border border-white/20 hover:bg-white/15 backdrop-blur-sm",
};

const sizes = {
  sm: "px-3.5 py-2 text-xs sm:text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-base",
};

export function WhatsAppButton({
  href,
  keyword = "IPTV Semestral",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} — IPTV Semestral`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4 sm:size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
