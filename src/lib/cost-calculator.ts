import { services, type Service } from "@/lib/config";

export type HairLengthTier = "scurt" | "mediu" | "lung" | "foarte-lung";

export type CostLine = {
  id: string;
  label: string;
  unit: string;
  quantity: number;
  unitCost: number;
};

export type ChargePreset = {
  fixed?: number;
  min?: number;
  max?: number;
  tiers?: Partial<Record<HairLengthTier, number>>;
};

export const hairLengthTierLabels: Record<HairLengthTier, string> = {
  scurt: "Păr scurt",
  mediu: "Păr mediu",
  lung: "Păr lung",
  "foarte-lung": "Păr foarte lung și des",
};

/** Preț încasat de la clientă — valori implicite după listă. */
export const chargePresets: Record<string, ChargePreset> = {
  "balayage-partial": { min: 600, max: 1000, fixed: 800 },
  "balayage-50": { min: 800, max: 1400, fixed: 1100 },
  "reversed-balayage": { min: 900, max: 1500, fixed: 1200 },
  "balayage-total": { min: 1000, max: 1800, fixed: 1400 },
  "colorare-completa": {
    tiers: { scurt: 200, mediu: 300, lung: 400, "foarte-lung": 525 },
  },
  tuns: { tiers: { scurt: 60, mediu: 70, lung: 80 } },
  "tuns-pachet-complet": { tiers: { scurt: 130, mediu: 160, lung: 180 } },
  "tuns-personalizat": { fixed: 100 },
  tratament: { fixed: 150 },
};

type MaterialTemplate = {
  id: string;
  label: string;
  unit: string;
  defaultQty: number;
  defaultUnitCost: number;
};

/** Materiale implicite per serviciu — editabile în calculator. */
export const serviceMaterialTemplates: Record<string, MaterialTemplate[]> = {
  "balayage-partial": [
    { id: "decolorant", label: "Pudră decolorantă", unit: "g", defaultQty: 40, defaultUnitCost: 0.45 },
    { id: "oxidant-20", label: "Oxidant 20 vol", unit: "ml", defaultQty: 120, defaultUnitCost: 0.08 },
    { id: "toner", label: "Toner / vopsea", unit: "ml", defaultQty: 60, defaultUnitCost: 0.35 },
    { id: "foil", label: "Folii", unit: "buc", defaultQty: 30, defaultUnitCost: 0.5 },
    { id: "treatment", label: "Tratament", unit: "doză", defaultQty: 1, defaultUnitCost: 25 },
    { id: "shampoo", label: "Șampon tehnic", unit: "ml", defaultQty: 30, defaultUnitCost: 0.15 },
  ],
  "balayage-50": [
    { id: "decolorant", label: "Pudră decolorantă", unit: "g", defaultQty: 60, defaultUnitCost: 0.45 },
    { id: "oxidant-20", label: "Oxidant 20 vol", unit: "ml", defaultQty: 180, defaultUnitCost: 0.08 },
    { id: "oxidant-30", label: "Oxidant 30 vol", unit: "ml", defaultQty: 60, defaultUnitCost: 0.09 },
    { id: "toner", label: "Toner / vopsea", unit: "ml", defaultQty: 90, defaultUnitCost: 0.35 },
    { id: "foil", label: "Folii", unit: "buc", defaultQty: 50, defaultUnitCost: 0.5 },
    { id: "treatment", label: "Tratament", unit: "doză", defaultQty: 1.5, defaultUnitCost: 25 },
    { id: "shampoo", label: "Șampon tehnic", unit: "ml", defaultQty: 40, defaultUnitCost: 0.15 },
  ],
  "reversed-balayage": [
    { id: "decolorant", label: "Pudră decolorantă", unit: "g", defaultQty: 55, defaultUnitCost: 0.45 },
    { id: "oxidant-20", label: "Oxidant 20 vol", unit: "ml", defaultQty: 150, defaultUnitCost: 0.08 },
    { id: "toner", label: "Toner / vopsea", unit: "ml", defaultQty: 80, defaultUnitCost: 0.35 },
    { id: "foil", label: "Folii", unit: "buc", defaultQty: 45, defaultUnitCost: 0.5 },
    { id: "treatment", label: "Tratament", unit: "doză", defaultQty: 1, defaultUnitCost: 25 },
    { id: "shampoo", label: "Șampon tehnic", unit: "ml", defaultQty: 35, defaultUnitCost: 0.15 },
  ],
  "balayage-total": [
    { id: "decolorant", label: "Pudră decolorantă", unit: "g", defaultQty: 80, defaultUnitCost: 0.45 },
    { id: "oxidant-20", label: "Oxidant 20 vol", unit: "ml", defaultQty: 240, defaultUnitCost: 0.08 },
    { id: "oxidant-30", label: "Oxidant 30 vol", unit: "ml", defaultQty: 90, defaultUnitCost: 0.09 },
    { id: "toner", label: "Toner / vopsea", unit: "ml", defaultQty: 120, defaultUnitCost: 0.35 },
    { id: "foil", label: "Folii", unit: "buc", defaultQty: 70, defaultUnitCost: 0.5 },
    { id: "treatment", label: "Tratament", unit: "doză", defaultQty: 2, defaultUnitCost: 25 },
    { id: "shampoo", label: "Șampon tehnic", unit: "ml", defaultQty: 50, defaultUnitCost: 0.15 },
  ],
  "colorare-completa": [
    { id: "color", label: "Vopsea", unit: "ml", defaultQty: 90, defaultUnitCost: 0.32 },
    { id: "oxidant-20", label: "Oxidant 20 vol", unit: "ml", defaultQty: 90, defaultUnitCost: 0.08 },
    { id: "treatment", label: "Tratament", unit: "doză", defaultQty: 0.5, defaultUnitCost: 25 },
    { id: "shampoo", label: "Șampon tehnic", unit: "ml", defaultQty: 25, defaultUnitCost: 0.15 },
  ],
  tuns: [
    { id: "shampoo", label: "Șampon", unit: "ml", defaultQty: 15, defaultUnitCost: 0.12 },
    { id: "styling", label: "Produs styling", unit: "ml", defaultQty: 10, defaultUnitCost: 0.2 },
  ],
  "tuns-pachet-complet": [
    { id: "shampoo", label: "Șampon", unit: "ml", defaultQty: 25, defaultUnitCost: 0.12 },
    { id: "mask", label: "Mască / balsam", unit: "ml", defaultQty: 20, defaultUnitCost: 0.18 },
    { id: "styling", label: "Produs styling", unit: "ml", defaultQty: 15, defaultUnitCost: 0.2 },
  ],
  "tuns-personalizat": [
    { id: "shampoo", label: "Șampon", unit: "ml", defaultQty: 20, defaultUnitCost: 0.12 },
    { id: "styling", label: "Produs styling", unit: "ml", defaultQty: 12, defaultUnitCost: 0.2 },
  ],
  tratament: [
    { id: "treatment", label: "Tratament reconstrucție", unit: "doză", defaultQty: 1, defaultUnitCost: 28 },
    { id: "shampoo", label: "Șampon", unit: "ml", defaultQty: 15, defaultUnitCost: 0.12 },
  ],
};

export const calculatorServices = services.filter((s) => s.id !== "consultatie");

export function serviceHasHairTiers(serviceId: string): boolean {
  return !!chargePresets[serviceId]?.tiers;
}

export function getHairTiersForService(serviceId: string): HairLengthTier[] {
  const tiers = chargePresets[serviceId]?.tiers;
  if (!tiers) return [];
  return Object.keys(tiers) as HairLengthTier[];
}

export function getDefaultCharge(
  serviceId: string,
  hairLength: HairLengthTier = "mediu",
): number {
  const preset = chargePresets[serviceId];
  if (!preset) return 0;
  if (preset.tiers?.[hairLength] != null) return preset.tiers[hairLength]!;
  if (preset.fixed != null) return preset.fixed;
  if (preset.min != null && preset.max != null) {
    return Math.round((preset.min + preset.max) / 2);
  }
  return preset.min ?? preset.max ?? 0;
}

export function getChargeRange(serviceId: string): { min?: number; max?: number } {
  const preset = chargePresets[serviceId];
  if (!preset) return {};
  if (preset.tiers) {
    const values = Object.values(preset.tiers).filter((v): v is number => v != null);
    return { min: Math.min(...values), max: Math.max(...values) };
  }
  return { min: preset.min, max: preset.max };
}

export function buildDefaultLines(serviceId: string): CostLine[] {
  const templates = serviceMaterialTemplates[serviceId] ?? [];
  return templates.map((t) => ({
    id: t.id,
    label: t.label,
    unit: t.unit,
    quantity: t.defaultQty,
    unitCost: t.defaultUnitCost,
  }));
}

export function lineSubtotal(line: CostLine): number {
  return line.quantity * line.unitCost;
}

export function sumLines(lines: CostLine[]): number {
  return lines.reduce((sum, line) => sum + lineSubtotal(line), 0);
}

export function calcMargin(revenue: number, totalCost: number): number {
  if (revenue <= 0) return 0;
  return ((revenue - totalCost) / revenue) * 100;
}

export function formatLei(value: number): string {
  return `${value.toLocaleString("ro-RO", { maximumFractionDigits: 0 })} lei`;
}

export function formatLeiDetailed(value: number): string {
  return `${value.toLocaleString("ro-RO", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} lei`;
}

const STORAGE_KEY = "cristina-barbu-cost-calculator-v1";

export type SavedCalculatorPrefs = {
  hourlyRate: number;
  unitCosts: Record<string, number>;
};

export function loadCalculatorPrefs(): SavedCalculatorPrefs {
  if (typeof window === "undefined") {
    return { hourlyRate: 0, unitCosts: {} };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { hourlyRate: 0, unitCosts: {} };
    return JSON.parse(raw) as SavedCalculatorPrefs;
  } catch {
    return { hourlyRate: 0, unitCosts: {} };
  }
}

export function saveCalculatorPrefs(prefs: SavedCalculatorPrefs): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
}

export function applySavedUnitCosts(
  lines: CostLine[],
  unitCosts: Record<string, number>,
): CostLine[] {
  return lines.map((line) => {
    const key = `${line.id}:${line.label}`;
    if (unitCosts[key] != null) {
      return { ...line, unitCost: unitCosts[key] };
    }
    return line;
  });
}

export function getServiceLabel(service: Service): string {
  return service.name;
}
