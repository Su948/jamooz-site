"utilizzare il client";

import ProductLeadTime from "@/lib/ItalianProductLeadTime";
import { useEffect, useMemo, useState } from "react";
import type { RegionalPricingConfig } from "@/lib/product-detail";

type MarketResponse = {
  country: string | null;
  source: "Ipoteca" | "non disponibile";
};

const marketNames: Record<string, string> = {
  JP: "Giappone",
  KR: "Corea del Sud",
  CN: "Cina continentale",
  HK: "Hong Kong",
  MO: "Macao",
  TW: "Taiwan",
  OTHER: "Tutti gli altri mercati",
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
  const marketLabel = effectiveMarket ? (marketNames[effectiveMarket] ?? effectiveMarket) : "Mercato non rilevato";
  const priceTiers = special ? config.specialPriceTiers : config.defaultPriceTiers;
  const prices = priceTiers?.map((tier) => Number(tier.price)).filter(Number.isFinite) ?? [];
  const priceRange = prices.length
    ? `${config.currency} ${Math.min(...prices).toFixed(2)}–${Math.max(...prices).toFixed(2)} / pezzo`
    : "Prezzo in attesa di conferma";

  const detectionCopy = useMemo(() => {
    if (loading) return "Rilevamento del mercato in corso…";
    if (selectedMarket !== "AUTO") return `Manual market selection: ${marketLabel}`;
    return detectedCountry ? `Detected market: ${marketLabel}` : "Il rilevamento automatico del mercato non è disponibile in anteprima locale.";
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
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#718097]">Prezzo regionale</p>
          <p className="mt-2 text-3xl font-black tracking-tight text-[#244f82]">
            {priceRange}
          </p>

        </div>
        <label className="market-selector min-w-[220px] text-xs font-bold uppercase tracking-[0.1em] text-[#718097]">
          Mercato / regione
          <select
            value={selectedMarket}
            onChange={(event) => updateMarket(event.target.value)}
            className="mt-2 min-h-11 w-full rounded-xl border border-[#ccd8e6] bg-white px-3 text-sm font-bold normal-case tracking-normal text-[#24344b]"
          >
            <option value="AUTO">Rilevamento automatico</option>
            {config.specialMarkets.map((country) => <option key={country} value={country}>{marketNames[country] ?? country}</option>)}
            <option value="OTHER">Tutti gli altri mercati</option>
          </select>
        </label>
      </div>



      {priceTiers?.length ? (
        <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-[#dfe5ee] sm:grid-cols-4">
          {priceTiers.map((tier, index) => (
            <div key={tier.quantity} className={`p-3 ${index % 2 === 0 ? "bg-[#f7faff]" : "bianco bg"} ${index > 0 ? "border-l border-[#dfe5ee]" : ""}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#7a8799]">{tier.quantity}</p>
              <p className="mt-1 text-sm font-black text-[#24344b]">US${tier.price} / pezzo</p>
            </div>
          ))}
        </div>
      ) : null}

      <p className="sample-price-row mt-3 text-sm font-semibold text-[#334055]">{moq ?? "MOQ 50 pezzi"}{samplePrice ? ` · Sample price: ${samplePrice}` : "· Citazione del campione su richiesta"}</p>
      <ProductLeadTime leadTime={leadTime} />
      <details className="mt-2 text-xs text-[#607086]"><summary className="cursor-pointer font-semibold">Dettagli regionali di prezzi e di rilevamento</summary>
          <p className="mt-2 text-xs font-bold text-[#52637a]">{detectionCopy}</p>
      <div className="regional-groups mt-5 grid gap-3 sm:grid-cols-2">
        <div className={`rounded-xl border p-4 ${special ? "border-[#315b8d] bg-[#eef5fc]" : "border-[#dfe5ee] bg-[#f7faff]"}`}>
          <p className="text-xs font-black uppercase tracking-[0.1em] text-[#315b8d]">Gruppo regionale</p>
          <p className="mt-2 text-sm leading-6 text-[#52637a]">{config.specialMarketLabel}</p>
        </div>
        <div className={`rounded-xl border p-4 ${!special ? "border-[#315b8d] bg-[#eef5fc]" : "border-[#dfe5ee] bg-[#f7faff]"}`}>
          <p className="text-xs font-black uppercase tracking-[0.1em] text-[#315b8d]">Gruppo standard</p>
          <p className="mt-2 text-sm leading-6 text-[#52637a]">{config.defaultMarketLabel}</p>
        </div>
      </div>
      <p className="market-explanation mt-4 text-xs leading-5 text-[#718097]">
        Il rilevamento IP imposta solo il mercato iniziale. Gli acquirenti possono correggere il mercato quando una VPN, una rete aziendale o un vettore mobile produce la posizione sbagliata. I prezzi finali sono confermati nella quotazione.
      </p>
      </details>
    </div>
  );
}
