import { Check } from "lucide-react";

const PUNTEN = [
  "Direct je prijs, zonder dat er iemand langs hoeft te komen",
  "Geen dagen wachten: in minuten geregeld",
  "Eén vaste prijs vooraf, zonder verrassingen",
];

/** Korte, rustige belofte tussen de prijzen en de veelgestelde vragen. */
export function ZorgMinder() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-14 text-center" id="zorg-minder">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Een zorg minder.</h2>
      <p className="mx-auto mt-4 max-w-lg text-lg text-slate-600">
        Een woning leegmaken is al zwaar genoeg. Jij maakt een paar foto&apos;s, wij regelen de rest.
      </p>
      <ul className="mx-auto mt-8 max-w-md space-y-3 text-left">
        {PUNTEN.map((t) => (
          <li key={t} className="flex items-start gap-3 rounded-xl border border-slate-200 px-4 py-3">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#166534] text-white">
              <Check className="size-4" strokeWidth={3} />
            </span>
            <span className="font-medium text-slate-900">{t}</span>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-xl font-semibold text-[#166534]">Daarna kun je verder.</p>
    </section>
  );
}
