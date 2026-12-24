import type { ReactNode } from "react";
import { SITE } from "@/lib/content";

type Style = "gold" | "line" | "ghost";
type Props = { style?: Style; children: ReactNode };

/** Opens the secure application portal. */
export function ApplyButton({ style = "gold", children }: Props) {
  return <a className={`btn btn-${style}`} href={SITE.applyUrl} target="_blank" rel="noopener noreferrer">{children}</a>;
}

/** Opens Salem's Calendly page. */
export function BookButton({ style = "line", children }: Props) {
  return <a className={`btn btn-${style}`} href={SITE.calendlyUrl} target="_blank" rel="noopener noreferrer">{children}</a>;
}
