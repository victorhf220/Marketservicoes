"use client";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function Card({ children, className, hover = false, padding = "md" }: { children: ReactNode; className?: string; hover?: boolean; padding?: "none" | "sm" | "md" | "lg" }) {
  const paddings = { none: "", sm: "p-3", md: "p-5", lg: "p-6" };
  return <div className={cn("bg-white rounded-2xl shadow-card border border-gray-100", paddings[padding], hover && "hover:shadow-hover hover:-translate-y-1 transition-all cursor-pointer", className)}>{children}</div>;
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mb-4", className)}>{children}</div>;
}

export function CardTitle({ children, className, as: Component = "h3" }: { children: ReactNode; className?: string; as?: "h2" | "h3" | "h4" }) {
  return <Component className={cn("font-heading font-semibold text-gray-900", className)}>{children}</Component>;
}

export function CardContent({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("", className)}>{children}</div>;
}
