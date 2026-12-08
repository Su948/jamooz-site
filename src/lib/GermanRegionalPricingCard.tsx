"use client";

function ProductLeadTime({leadTime}:{leadTime?:string}) {return <div className="lead-time-panel"><p className="font-semibold">Lieferzeit</p><p>{leadTime || 'Muster: 7 Tage nach Designfreigabe. 50 Stück: 15 Tage; 500 Stück: 20 Tage; 3.000 Stück: 35 Tage. Sonderkonfigurationen, Werkzeugbau, Spitzenzeiten und andere Ausnahmen werden separat besprochen.'}</p></div>;}
import { useEffect, useMemo, useState } from "react";
import type { RegionalPricingConfig } from "@/lib/product-detail";

type MarketResponse = {
  country: string | null;
  source: "ip" | "unavailable";
};

const marketNames: Record<string, string> = {
  JP: "Japan",
  KR: "Südkorea",
  CN: "Festlandchina",
  HK: "Hong Kong",
  MO: "Macao",
  TW: "Taiwan",
  OTHER: "Alle anderen Märkte",
};

export default function RegionalPricingCard({ config, moq, samplePrice, leadTime }: { config: RegionalPricingConfig; moq?: string; samplePrice?: string; leadTime?: string }) {
  const [detectedCountry, setDetectedCountry] = useState<string | null>(null);
  const [selectedMarket, setSelectedMarket] = useState<string>("AUTO");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = window.localStorage.getItem("jmz-market-override");
    if (stored) queueMicrotask(() => setSelectedMarket(stored));

    fetch("/api/market", { cache: "no-store" })
      .then((response) => response.json() as Promise<MarketResponse>)
      .then((data) => setDetectedCountry(data.country))
      .catch(() => setDetectedCountry(null))
      .finally(() => setLoading(false));
  }, []);

  const effectiveMarket = selectedMarket === "AUTO" ? detectedCountry : selectedMarket;
  const special = effectiveMarket ? config.specialMarkets.includes(effectiveMarket) : false;
  const marketLabel = effectiveMarket ? (marketNames[effectiveMarket] ?? effectiveMarket) : "Markt nicht erkannt";
  const priceTiers = special ? config.specialPriceTiers : config.defaultPriceTiers;
  const prices = priceTiers?.map((tier) => Number(tier.price)).filter(Number.isFinite) ?? [];
  const priceRange = prices.length
    ? `${config.currency} ${Math.min(...prices).toFixed(2)}–${Math.max(...prices).toFixed(2)} / Stück`
    : "Preis noch zu bestätigen";

  const detectionCopy = useMemo(() => {
    if (loading) return "Ihr Markt wird ermittelt …";
    if (selectedMarket !== "AUTO") return `Manuell gewählter Markt: ${marketLabel}`;
    return detectedCountry ? `Erkannter Markt: ${marketLabel}` : "Automatische Markterkennung derzeit nicht verfügbar. Bitte wählen Sie den Zielmarkt.";
  }, [detectedCountry, loading, marketLabel, selectedMarket]);

  const updateMarket = (value: string) => {
    setSelectedMarket(value);
    if (value === "AUTO") window.localStorage.removeItem("jmz-market-override");
    else window.localStorage.setItem("jmz-market-override", value);
  };

  return (
    <div className="product-overview-price regional-price-card mt-8 rounded-2xl border border-white/85 bg-white/82 p-5 shadow-[0_20px_55px_rgba(38,67,105,0.09)] backdrop-blur sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#718097]">Regionaler Preis</p>
          <p className="mt-2 text-3xl font-black tracking-tight text-[#244f82]">
            {priceRange}
          </p>

        </div>
        <label className="market-selector min-w-[220px] text-xs font-bold uppercase tracking-[0.1em] text-[#718097]">
          Markt / Region
          <select
            value={selectedMarket}
            onChange={(event) => updateMarket(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-xl border border-[#ccd8e6] bg-white px-3 text-sm font-bold normal-case tracking-normal text-[#24344b]"
          >
            <option value="AUTO">Automatische Erkennung</option>
            {config.specialMarkets.map((country) => <option key={country} value={country}>{marketNames[country] ?? country}</option>)}
            <option value="OTHER">Alle anderen Märkte</option>
          </select>
        </label>
      </div>



      {priceTiers?.length ? (
        <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-[#dfe5ee] sm:grid-cols-4">
          {priceTiers.map((tier, index) => (
            <div key={tier.quantity.replace("pcs", "Stück")} className={`p-3 ${index % 2 === 0 ? "bg-[#f7faff]" : "bg-white"} ${index > 0 ? "border-l border-[#dfe5ee]" : ""}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#7a8799]">{tier.quantity.replace("pcs", "Stück")}</p>
              <p className="mt-1 text-sm font-black text-[#24344b]">US${tier.price} / Stück</p>
            </div>
          ))}
        </div>
      ) : null}

      <p className="sample-price-row mt-3 text-sm font-semibold text-[#334055]">{moq ?? "Mindestbestellmenge 50 Stück"}{samplePrice ? ` · Musterpreis: ${samplePrice}` : " · Musterangebot auf Anfrage"}</p>
      <ProductLeadTime leadTime={leadTime} />
      <details className="mt-2 text-xs text-[#607086]"><summary className="cursor-pointer font-semibold">Regionale Preise und Markterkennung</summary>
          <p className="mt-2 text-xs font-bold text-[#52637a]">{detectionCopy}</p>
      <div className="regional-groups mt-5 grid gap-3 sm:grid-cols-2">
        <div className={`rounded-xl border p-4 ${special ? "border-[#315b8d] bg-[#eef5fc]" : "border-[#dfe5ee] bg-[#f7faff]"}`}>
          <p className="text-xs font-black uppercase tracking-[0.1em] text-[#315b8d]">Regionale Gruppe</p>
          <p className="mt-2 text-sm leading-6 text-[#52637a]">{config.specialMarketLabel}</p>
        </div>
        <div className={`rounded-xl border p-4 ${!special ? "border-[#315b8d] bg-[#eef5fc]" : "border-[#dfe5ee] bg-[#f7faff]"}`}>
          <p className="text-xs font-black uppercase tracking-[0.1em] text-[#315b8d]">Standardgruppe</p>
          <p className="mt-2 text-sm leading-6 text-[#52637a]">{config.defaultMarketLabel}</p>
        </div>
      </div>
      <p className="market-explanation mt-4 text-xs leading-5 text-[#718097]">
        Die IP-Erkennung bestimmt nur die anfängliche Auswahl. Bei einer unzutreffenden Zuordnung durch VPN, Firmennetzwerk oder Mobilfunk können Käufer den Markt korrigieren. Der endgültige Preis wird im Angebot bestätigt.
      </p>
      </details>
    </div>
  );
}
