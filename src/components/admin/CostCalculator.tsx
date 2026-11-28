"use client";

import {
  applySavedUnitCosts,
  buildDefaultLines,
  calcMargin,
  calculatorServices,
  formatLei,
  formatLeiDetailed,
  getChargeRange,
  getDefaultCharge,
  hairLengthTierLabels,
  lineSubtotal,
  loadCalculatorPrefs,
  saveCalculatorPrefs,
  serviceHasHairTiers,
  getHairTiersForService,
  sumLines,
  type CostLine,
  type HairLengthTier,
} from "@/lib/cost-calculator";
import { formatServiceDuration } from "@/lib/config";
import { useCallback, useEffect, useMemo, useState } from "react";

function newLineId(): string {
  return `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function CostCalculator() {
  const [serviceId, setServiceId] = useState(calculatorServices[0]?.id ?? "");
  const [hairLength, setHairLength] = useState<HairLengthTier>("mediu");
  const [clientCharge, setClientCharge] = useState(0);
  const [laborHours, setLaborHours] = useState(0);
  const [hourlyRate, setHourlyRate] = useState(0);
  const [lines, setLines] = useState<CostLine[]>([]);
  const [overhead, setOverhead] = useState(0);
  const [notes, setNotes] = useState("");

  const selectedService = calculatorServices.find((s) => s.id === serviceId);
  const hasTiers = serviceHasHairTiers(serviceId);
  const hairTiers = getHairTiersForService(serviceId);
  const chargeRange = getChargeRange(serviceId);

  const initForService = useCallback((id: string, length: HairLengthTier) => {
    const prefs = loadCalculatorPrefs();
    const defaultLines = applySavedUnitCosts(buildDefaultLines(id), prefs.unitCosts);
    const service = calculatorServices.find((s) => s.id === id);
    setLines(defaultLines);
    setClientCharge(getDefaultCharge(id, length));
    setHourlyRate(prefs.hourlyRate);
    setLaborHours(service ? service.durationMinutes / 60 : 0);
    setOverhead(0);
    setNotes("");
  }, []);

  useEffect(() => {
    initForService(serviceId, hairLength);
  }, [serviceId, hairLength, initForService]);

  const materialsCost = useMemo(() => sumLines(lines), [lines]);
  const laborCost = laborHours * hourlyRate;
  const totalCost = materialsCost + laborCost + overhead;
  const profit = clientCharge - totalCost;
  const margin = calcMargin(clientCharge, totalCost);

  function updateLine(id: string, patch: Partial<CostLine>) {
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }

  function removeLine(id: string) {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }

  function addLine() {
    setLines((prev) => [
      ...prev,
      {
        id: newLineId(),
        label: "Material extra",
        unit: "buc",
        quantity: 1,
        unitCost: 0,
      },
    ]);
  }

  function persistPrefs() {
    const unitCosts: Record<string, number> = {};
    for (const line of lines) {
      unitCosts[`${line.id}:${line.label}`] = line.unitCost;
    }
    saveCalculatorPrefs({ hourlyRate, unitCosts });
  }

  function resetLines() {
    initForService(serviceId, hairLength);
  }

  return (
    <div className="mt-8 space-y-8">
      <div>
        <p className="text-sm leading-relaxed text-muted">
          Calculează costul materialelor și manoperei pentru fiecare serviciu.
          Prețurile unitare se salvează local în browser.
        </p>
      </div>

      <section className="space-y-5 border border-border p-4 sm:p-6">
        <h2 className="font-display text-xl text-foreground">Serviciu</h2>

        <label className="block">
          <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.18em] text-muted">
            Ce ai făcut
          </span>
          <select
            value={serviceId}
            onChange={(e) => {
              const id = e.target.value;
              setServiceId(id);
              const tiers = getHairTiersForService(id);
              if (tiers[0]) setHairLength(tiers[0]);
            }}
            className="w-full border border-border-strong bg-background px-4 py-3 text-foreground"
          >
            {calculatorServices.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        {selectedService && (
          <p className="text-sm text-muted">
            Durată orientativă: {formatServiceDuration(selectedService)}
            {chargeRange.min != null && chargeRange.max != null && (
              <> · Listă: {formatLei(chargeRange.min)}–{formatLei(chargeRange.max)}</>
            )}
          </p>
        )}

        {hasTiers && (
          <div>
            <p className="mb-2 text-[0.65rem] uppercase tracking-[0.18em] text-muted">
              Lungime păr
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {hairTiers.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => {
                    setHairLength(tier);
                    setClientCharge(getDefaultCharge(serviceId, tier));
                  }}
                  className={`border px-3 py-3 text-left text-xs sm:text-sm ${
                    hairLength === tier
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-foreground"
                  }`}
                >
                  {hairLengthTierLabels[tier]}
                  <span className="mt-1 block opacity-80">
                    {formatLei(getDefaultCharge(serviceId, tier))}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <label className="block">
          <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.18em] text-muted">
            Încasat de la clientă (lei)
          </span>
          <input
            type="number"
            min={0}
            step={1}
            value={clientCharge || ""}
            onChange={(e) => setClientCharge(Number(e.target.value) || 0)}
            className="w-full border border-border-strong bg-background px-4 py-3 text-foreground"
          />
        </label>
      </section>

      <section className="space-y-4 border border-border p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl text-foreground">Materiale & produse</h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={resetLines}
              className="border border-border-strong px-3 py-2 text-[0.6rem] uppercase tracking-[0.14em] text-muted"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={addLine}
              className="border border-border-strong px-3 py-2 text-[0.6rem] uppercase tracking-[0.14em] text-foreground"
            >
              + Linie
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {lines.map((line) => (
            <div
              key={line.id}
              className="grid gap-2 border border-border p-3 sm:grid-cols-[1fr_72px_88px_88px_auto] sm:items-end sm:gap-3"
            >
              <label className="block min-w-0">
                <span className="mb-1 block text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                  Produs
                </span>
                <input
                  type="text"
                  value={line.label}
                  onChange={(e) => updateLine(line.id, { label: e.target.value })}
                  className="w-full border border-border-strong bg-background px-3 py-2 text-sm"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                  Cant. ({line.unit})
                </span>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={line.quantity || ""}
                  onChange={(e) =>
                    updateLine(line.id, { quantity: Number(e.target.value) || 0 })
                  }
                  className="w-full border border-border-strong bg-background px-3 py-2 text-sm"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                  Preț/u
                </span>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={line.unitCost || ""}
                  onChange={(e) =>
                    updateLine(line.id, { unitCost: Number(e.target.value) || 0 })
                  }
                  className="w-full border border-border-strong bg-background px-3 py-2 text-sm"
                />
              </label>
              <div className="py-2 text-sm text-foreground sm:pb-2">
                {formatLeiDetailed(lineSubtotal(line))}
              </div>
              <button
                type="button"
                onClick={() => removeLine(line.id)}
                className="self-center text-[0.6rem] uppercase tracking-[0.12em] text-muted sm:pb-2"
                aria-label="Șterge linia"
              >
                Șterge
              </button>
            </div>
          ))}
        </div>

        <p className="text-right text-sm text-muted">
          Subtotal materiale:{" "}
          <span className="text-foreground">{formatLeiDetailed(materialsCost)}</span>
        </p>
      </section>

      <section className="grid gap-4 border border-border p-4 sm:grid-cols-2 sm:p-6">
        <label className="block">
          <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.18em] text-muted">
            Ore manoperă
          </span>
          <input
            type="number"
            min={0}
            step="0.25"
            value={laborHours || ""}
            onChange={(e) => setLaborHours(Number(e.target.value) || 0)}
            className="w-full border border-border-strong bg-background px-4 py-3"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.18em] text-muted">
            Cost orar manoperă (lei)
          </span>
          <input
            type="number"
            min={0}
            step={1}
            value={hourlyRate || ""}
            onChange={(e) => setHourlyRate(Number(e.target.value) || 0)}
            className="w-full border border-border-strong bg-background px-4 py-3"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.18em] text-muted">
            Alte costuri (chirie, utilități, consumabile — opțional)
          </span>
          <input
            type="number"
            min={0}
            step={1}
            value={overhead || ""}
            onChange={(e) => setOverhead(Number(e.target.value) || 0)}
            className="w-full border border-border-strong bg-background px-4 py-3"
          />
        </label>
      </section>

      <section className="border border-foreground bg-background-subtle/40 p-5 sm:p-6">
        <h2 className="font-display text-xl text-foreground">Rezumat</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Materiale</dt>
            <dd>{formatLeiDetailed(materialsCost)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Manoperă ({laborHours}h × {hourlyRate} lei)</dt>
            <dd>{formatLeiDetailed(laborCost)}</dd>
          </div>
          {overhead > 0 && (
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Alte costuri</dt>
              <dd>{formatLeiDetailed(overhead)}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4 border-t border-border pt-2 font-medium">
            <dt className="text-foreground">Cost total</dt>
            <dd className="text-foreground">{formatLeiDetailed(totalCost)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Încasat clientă</dt>
            <dd>{formatLeiDetailed(clientCharge)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-border pt-2">
            <dt className="text-foreground">Profit</dt>
            <dd className={profit >= 0 ? "text-foreground" : "text-red-600"}>
              {formatLeiDetailed(profit)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Marjă</dt>
            <dd className={margin >= 0 ? "text-accent" : "text-red-600"}>
              {margin.toFixed(1)}%
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={persistPrefs}
          className="btn-premium mt-6 w-full border border-foreground bg-foreground py-3 text-[0.65rem] uppercase tracking-[0.18em] text-background sm:w-auto sm:px-8"
        >
          Salvează prețuri unitare
        </button>
      </section>

      <label className="block">
        <span className="mb-2 block text-[0.65rem] uppercase tracking-[0.18em] text-muted">
          Note (opțional)
        </span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Ex: clientă nouă, extra toner, promoție..."
          className="w-full border border-border-strong bg-background px-4 py-3 text-sm"
        />
      </label>
    </div>
  );
}
