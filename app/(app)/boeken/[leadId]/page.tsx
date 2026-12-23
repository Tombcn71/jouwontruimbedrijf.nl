import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Download } from "lucide-react";
import { getCompanyById } from "@/lib/companies";
import { bookingUrl, shortBookingUrl, getLeadForBooking } from "@/lib/leads";
import { offerteGeldigTot, offerteReferentie } from "@/lib/offerte";
import { invoiceFromLead } from "@/lib/invoices";
import { InvoiceView, invoiceColor } from "@/app/(app)/dashboard/_invoice/invoice-view";
import { formatDate, formatDateTime, formatEuroCents } from "@/lib/format";
import { confirmBooking } from "./actions";
import { WhatsAppOntvangen } from "./whatsapp-ontvangen";
import { uitvoerderNaam } from "@/lib/executors";
import { toWhatsAppNumber } from "@/lib/whatsapp";
import { offerteWhatsAppTekst } from "@/lib/offerte-bericht";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Je offerte", robots: { index: false } };

/**
 * De offerte van de klant: hier komt hij direct na het aanvragen in de widget
 * (in de laag op de site van de ontruimer) en via de knop in de offertemail.
 * Bekijken, akkoord geven, pdf downloaden en delen. White-label.
 */
export default async function BookingPage({
  params,
  searchParams,
}: PageProps<"/boeken/[leadId]">) {
  const [{ leadId }, query] = await Promise.all([params, searchParams]);
  const { t } = query;
  const token = typeof t === "string" ? t : "";
  const lead = await getLeadForBooking(leadId, token);
  if (!lead) notFound();
  const company = await getCompanyById(lead.companyId);
  const uitvoerder = company ? uitvoerderNaam(company, lead.executorIdx) : null;
  if (!company) notFound();

  // Marketplace-boeking: de klant ziet zijn boeking met de factuur om te downloaden.
  const invoice = invoiceFromLead(lead);
  if (invoice) {
    return (
      <div className="min-h-dvh bg-slate-50 px-4 py-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <Check className="size-7" />
            </div>
            <h1 className="mt-4 text-2xl font-bold tracking-tight">Je verhuizing is geboekt</h1>
            <p className="mt-2 text-slate-600">
              Bij {company.name}
              {lead.moveDate ? ` op ${formatDate(lead.moveDate)}` : ""}. Je betaalt op de verhuisdag, als alles klaar is.
            </p>
            <a
              href={`/boeken/${lead.id}/factuur?t=${encodeURIComponent(token)}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white shadow-md transition hover:brightness-95"
              style={{ background: invoiceColor(company.primaryColor) }}
            >
              <Download className="size-4" /> Download factuur
            </a>
          </div>
          <InvoiceView seller={company} invoice={invoice} forCustomer />
        </div>
      </div>
    );
  }

  const accepted = lead.acceptedAt !== null || lead.status === "gewonnen";
  const closed = lead.status === "verloren";
  const kleur = /^#[0-9a-fA-F]{6}$/.test(company.primaryColor) ? company.primaryColor : "#166534";
  const deelUrl = bookingUrl(lead) ?? "";
  const pdfUrl = `/boeken/${lead.id}/pdf?t=${encodeURIComponent(token)}`;
  const volume = Number(lead.totalVolumeM3);
  // Overzicht per kamer; de losse 'inhoud van kasten (verhuisdozen)' voegen we samen tot één regel.
  const kamers = (() => {
    const perKamer = new Map<string, { m3: number; items: Map<string, number>; dozen: number }>();
    for (const it of lead.inventory ?? []) {
      const naam = it.room?.trim() || "Overig";
      const k = perKamer.get(naam) ?? { m3: 0, items: new Map(), dozen: 0 };
      k.m3 += it.quantity * it.volumeM3;
      if (/verhuisdozen/i.test(it.name)) k.dozen += it.quantity;
      else k.items.set(it.name, (k.items.get(it.name) ?? 0) + it.quantity);
      perKamer.set(naam, k);
    }
    return [...perKamer.entries()].map(([naam, k]) => ({
      naam,
      m3: k.m3,
      regels: [...[...k.items.entries()].map(([n, q]) => (q > 1 ? `${q}× ${n}` : n)), ...(k.dozen ? [`${k.dozen} verhuisdozen met losse spullen`] : [])],
    }));
  })();

  return (
    <div className="min-h-dvh bg-slate-100 px-4 pt-6 pb-32 text-slate-900 sm:pt-10" style={{ "--accent": kleur } as React.CSSProperties}>
      <div className="mx-auto max-w-2xl space-y-4 duration-500 animate-in fade-in lg:max-w-4xl">
        {/* Kop: bedrijf en offertegegevens */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          <div className="h-1.5" style={{ background: kleur }} />
          <div className="flex flex-col gap-5 p-6 sm:flex-row sm:justify-between">
            <div>
              {company.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={company.logoUrl} alt={company.name} className="mb-3 h-14 w-auto max-w-[200px] object-contain" />
              ) : (
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={kleur} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mb-3">
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                  <path d="M15 18H9" />
                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                  <circle cx="17" cy="18" r="2" />
                  <circle cx="7" cy="18" r="2" />
                </svg>
              )}
              <p className="text-lg font-bold" style={{ color: kleur }}>{company.name}</p>
              {uitvoerder && <p className="text-xs text-slate-500">{uitvoerder}</p>}
            </div>
            <div className="sm:text-right">
              <h1 className="text-2xl font-bold tracking-tight">Offerte</h1>
              <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 text-sm text-slate-500 sm:justify-items-end">
                <dt>Referentie</dt><dd className="font-medium text-slate-700">{offerteReferentie(lead)}</dd>
                <dt>Datum</dt><dd className="font-medium text-slate-700">{formatDate(lead.createdAt)}</dd>
                <dt>Geldig tot</dt><dd className="font-medium text-slate-700">{formatDate(offerteGeldigTot(lead))}</dd>
              </dl>
            </div>
          </div>
          <div className="border-t border-slate-100 px-6 py-5 text-sm leading-relaxed text-slate-600">
            <p className="font-semibold text-slate-900">Hoi {lead.customerName.split(/\s+/)[0]},</p>
            <p className="mt-2">
              Bedankt voor je aanvraag! Hieronder staat je offerte. Ga je akkoord, dan nemen we vandaag nog contact met je op, meestal al binnen een kwartier, om het zo snel mogelijk te organiseren. We zijn flexibel in de planning en regelen het op een moment dat jou uitkomt. Er komt niemand langs voor een opname en je hoeft er niet voor thuis te blijven: wij hebben alles al gezien op je foto&apos;s.
            </p>
          </div>
        </section>

        {/* Prijs */}
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold tracking-wide text-slate-500 uppercase">Ontruiming</p>
          <div className="mt-2 grid gap-1 text-sm text-slate-600">
            {lead.fromAddress && <p>{lead.fromAddress}</p>}
            {lead.moveDate && <p>Voorkeursdatum {formatDate(lead.moveDate)}</p>}
          </div>
          {volume > 0 && (
            <div className="mt-4 flex items-baseline justify-between gap-4 rounded-xl bg-slate-50 px-4 py-3">
              <span className="text-sm text-slate-600">Hoeveelheid inboedel</span>
              <span className="text-xl font-bold tabular-nums">{Math.max(1, Math.ceil(volume)).toLocaleString("nl-NL")} m³</span>
            </div>
          )}
          <div className="mt-5 flex items-baseline justify-between gap-4 border-t-2 border-slate-900 pt-4">
            <span className="font-bold">Totaalprijs incl. btw</span>
            <span className="text-3xl font-bold tabular-nums" style={{ color: kleur }}>{formatEuroCents(lead.totalCents)}</span>
          </div>
          <p className="mt-2 text-sm text-slate-600">Inclusief voorrijkosten, afvoer en btw.</p>

          <details className="mt-4 rounded-xl border border-slate-200 px-4 py-3 text-sm">
            <summary className="cursor-pointer font-semibold text-slate-700">Specificatie van de prijs</summary>
            <ul className="mt-3 divide-y divide-slate-100">
              {lead.priceBreakdown.map((l, i) => (
                <li key={i} className="flex justify-between gap-4 py-2">
                  <span className="text-slate-600">{l.label}</span>
                  <span className="shrink-0 tabular-nums">{formatEuroCents(l.amountCents)}</span>
                </li>
              ))}
              <li className="flex justify-between gap-4 py-2 text-slate-500">
                <span>Btw</span>
                <span className="tabular-nums">{formatEuroCents(lead.vatCents)}</span>
              </li>
            </ul>
          </details>

          {kamers.length > 0 && (
            <details className="mt-3 rounded-xl border border-slate-200 px-4 py-3 text-sm">
              <summary className="cursor-pointer font-semibold text-slate-700">Wat we hebben gezien (kijk dit even na)</summary>
              <div className="mt-3 space-y-3">
                {kamers.map((k) => (
                  <div key={k.naam}>
                    <p className="flex justify-between gap-4 font-semibold text-slate-800">
                      <span>{k.naam}</span>
                      <span className="tabular-nums text-slate-500">{k.m3.toLocaleString("nl-NL", { maximumFractionDigits: 1 })} m³</span>
                    </p>
                    <p className="mt-0.5 text-slate-600">{k.regels.join(", ")}</p>
                  </div>
                ))}
              </div>
            </details>
          )}
          <p className="mt-4 text-sm font-medium text-slate-800">
            Kijk nog één keer na of alles klopt bij &ldquo;Wat we hebben gezien&rdquo;. Een stoel meer of minder is geen punt, een vergeten kamer of berging wel. Komt er niets bij, dan is dit je eindprijs.
          </p>
          {!closed && !accepted && (
            <form action={confirmBooking} className="mt-5">
              <input type="hidden" name="leadId" value={lead.id} />
              <input type="hidden" name="t" value={token} />
              <button
                type="submit"
                className="w-full rounded-full bg-(--accent) px-6 py-4 text-lg font-bold text-white shadow-md transition hover:brightness-95 active:scale-[0.99]"
              >
                Ja, ik ga akkoord
              </button>
              <p className="mt-2 text-center text-xs text-slate-500">Wij nemen vandaag nog contact met je op.</p>
            </form>
          )}
        </section>

        {/* Akkoord */}
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          {closed ? (
            <>
              <h2 className="font-bold">Deze offerte is verlopen</h2>
              <p className="mt-1 text-sm text-slate-600">
                Neem contact op met {company.name} voor een nieuwe offerte{company.phone ? ` (${company.phone})` : ""}.
              </p>
            </>
          ) : accepted ? (
            <div className="flex gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Check className="size-5" />
              </span>
              <div>
                <h2 className="font-bold">Akkoord ontvangen, bedankt!</h2>
                <p className="mt-1 text-sm text-slate-600">
                  {company.name} heeft je akkoord ontvangen{lead.acceptedAt ? ` (${formatDateTime(lead.acceptedAt)})` : ""} en
                  neemt contact met je op. Je offerte kun je hier altijd terugvinden of downloaden.
                </p>
              </div>
            </div>
          ) : (
            <></>
          )}
          <a
            href={pdfUrl}
            className="mt-4 flex items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold transition first:mt-0 hover:bg-slate-50"
          >
            <Download className="size-4" /> Download als pdf
          </a>
        </section>

      </div>

      {!closed && deelUrl && toWhatsAppNumber(lead.customerPhone ?? "") && (
        <WhatsAppOntvangen
          leadId={lead.id}
          nummer={toWhatsAppNumber(lead.customerPhone ?? "") as string}
          tekst={offerteWhatsAppTekst({ voornaam: lead.customerName.split(/\s+/)[0], totalCents: lead.totalCents, moveDate: lead.moveDate, url: shortBookingUrl(lead) ?? deelUrl })}
        />
      )}
    </div>
  );
}
