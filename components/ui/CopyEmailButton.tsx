"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copied = status === "copied";
  const Icon = copied ? Check : Copy;

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button className="button button-outline" type="button" onClick={copy}><Icon size={17} aria-hidden="true" />{copied ? "Email copiado" : "Copiar email"}</button>
      <span className={status === "failed" ? "copy-feedback" : "sr-only"} role="status">{copied ? "Dirección de correo copiada al portapapeles." : status === "failed" ? "Selecciona la dirección de correo para copiarla manualmente." : ""}</span>
    </>
  );
}
