"use client";
import { cn } from "@/lib/utils";

interface BadgeProps { children: React.ReactNode; variant?: "default" | "success" | "warning" | "danger" | "info" | "primary"; size?: "sm" | "md"; className?: string }
export function Badge({ children, variant = "default", size = "md", className }: BadgeProps) {
  const variants = { default: "bg-gray-100 text-gray-700", success: "bg-secondary-100 text-secondary-700", warning: "bg-accent-100 text-accent-700", danger: "bg-red-100 text-red-700", info: "bg-blue-100 text-blue-700", primary: "bg-primary-100 text-primary-700" };
  const sizes = { sm: "px-2 py-0.5 text-xs", md: "px-3 py-1 text-sm" };
  return <span className={cn("inline-flex items-center font-medium rounded-full", variants[variant], sizes[size], className)}>{children}</span>;
}

interface RatingBadgeProps { rating: number; size?: "sm" | "md" | "lg"; showCount?: boolean; reviewCount?: number }
export function RatingBadge({ rating, size = "md", showCount = true, reviewCount }: RatingBadgeProps) {
  const sizes = { sm: "text-xs px-2 py-0.5", md: "text-sm px-2.5 py-1", lg: "text-base px-3 py-1.5" };
  return <span className={cn("inline-flex items-center gap-1 bg-secondary-500 text-white font-semibold rounded-full", sizes[size])}><svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>{rating.toFixed(1)}{showCount && reviewCount !== undefined && <span className="opacity-75">({reviewCount})</span>}</span>;
}

const statusConfig: Record<string, { label: string; variant: "default" | "success" | "warning" | "danger" | "info" }> = {
  pending: { label: "Pendente", variant: "warning" }, in_progress: { label: "Em Andamento", variant: "info" },
  completed: { label: "Concluído", variant: "success" }, cancelled: { label: "Cancelado", variant: "danger" },
  paid: { label: "Pago", variant: "success" }, active: { label: "Ativo", variant: "success" },
  rejected: { label: "Rejeitado", variant: "danger" },
};
export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || { label: status, variant: "default" };
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
