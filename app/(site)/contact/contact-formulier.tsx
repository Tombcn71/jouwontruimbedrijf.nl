"use client";

import { useActionState, useState } from "react";
import { verstuurBericht, type ContactState } from "./actions";
import { ONDERWERPEN } from "./onderwerpen";

const start: ContactState = { status: "idle" };

const veld: React.CSSProperties = {
  display: "block", width: "100%", marginTop: 6, border: "1px solid #cbd5e1", borderRadius: 12,
  padding: "13px 14px", fontSize: 16, color: "#0f172a", background: "#fff", fontFamily: "inherit", boxSizing: "border-box",
};
const label: React.CSSProperties = { display: "block", fontSize: 14, fontWeight: 600, color: "#0f172a" };

export function ContactFormulier() {
  const [state, actie, bezig] = useActionState(verstuurBericht, start);
  const [geladen] = useState(() => Date.now());

  if (state.status === "ok") {
    return (
      <div role="status" style={{ marginTop: 16, padding: "22px 22px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 16, color: "#14532d" }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: 18 }}>Bericht verstuurd</p>
        <p style={{ margin: "6px 0 0" }}>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={actie} noValidate={false} style={{ marginTop: 16, padding: 22, border: "1px solid #e2e8f0", borderRadius: 16, background: "#fff", display: "grid", gap: 16 }}>
      <label style={label}>
        Waar gaat je vraag over?
        <select name="onderwerp" required defaultValue="" style={veld}>
          <option value="" disabled>Kies een onderwerp</option>
          {ONDERWERPEN.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>

      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
        <label style={label}>
          Je naam
          <input name="naam" required minLength={2} maxLength={100} autoComplete="name" style={veld} />
        </label>
        <label style={label}>
          E-mailadres
          <input name="email" type="email" required maxLength={200} autoComplete="email" style={veld} />
        </label>
      </div>

      <label style={label}>
        Telefoonnummer <span style={{ fontWeight: 400, color: "#64748b" }}>(niet verplicht)</span>
        <input name="telefoon" type="tel" maxLength={40} autoComplete="tel" style={veld} />
      </label>

      <label style={label}>
        Je bericht
        <textarea name="bericht" required minLength={10} maxLength={2000} rows={6} style={{ ...veld, resize: "vertical" }} />
      </label>

      {/* Verstopt veld en tijd: tegen spam. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }}>
        <label>Laat dit veld leeg<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <input type="hidden" name="t" value={geladen} />

      {state.status === "error" && (
        <p role="alert" style={{ margin: 0, padding: "10px 14px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, color: "#b91c1c", fontSize: 14 }}>
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={bezig}
        style={{ background: bezig ? "#4d7c5f" : "#166534", color: "#fff", border: 0, borderRadius: 12, padding: "15px 22px", fontSize: 17, fontWeight: 700, cursor: bezig ? "wait" : "pointer", justifySelf: "start", minWidth: 190 }}
      >
        {bezig ? "Versturen…" : "Verstuur bericht"}
      </button>
      <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>
        We gebruiken je gegevens alleen om je vraag te beantwoorden. Lees onze <a href="/privacyverklaring" style={{ textDecoration: "underline" }}>privacyverklaring</a>.
      </p>
    </form>
  );
}
