export default function ProductLeadTime({ leadTime }: { leadTime?: string }) {
  return <div className="lead-time-panel">
    <p className="font-semibold text-[#334055]">Tempi di produzione</p>
    {leadTime ? <p className="mt-2 text-sm leading-6 text-[#607086]">{leadTime}</p> : <>
      <dl className="lead-time-grid">
        {[["Campioni", "7 giorni"], ["50 pezzi", "15 giorni"], ["500 pezzi", "20 giorni"], ["3.000 pezzi", "35 giorni"]].map(([quantity, time]) => <div key={quantity}><dt>{quantity}</dt><dd>{time}</dd></div>)}
      </dl>
      <p className="lead-time-note">Campioni dopo l'approvazione del progetto. Configurazioni speciali, utensili, periodi di punta e altre eccezioni sono discusse separatamente.</p>
    </>}
  </div>;
}
