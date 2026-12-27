"use client";

import { useState } from "react";

import { options, checklist, faq } from "./content";

const focus = " focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700";
const heading = "text-2xl sm:text-3xl font-bold tracking-tight";
const link = "font-semibold text-violet-700 underline underline-offset-4 hover:text-violet-800";
const button = "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-center text-sm font-bold transition " + focus;

function Status({ready}:{ready:boolean}) {
  return <svg aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {ready ? <><circle cx="12" cy="12" r="10"/><path d="m7.5 12 3 3 6-6"/></> : <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2"/></>}
  </svg>;
}

export default function Planner(){
  const [value,setValue] = useState("500");
  const [copied,setCopied] = useState("");
  const units = Number(value);
  const valid = /^[1-9]\d*$/.test(value) && Number.isSafeInteger(units);
  const qty = valid ? units : 0;
  const total = qty.toLocaleString("en-US");
  const count = options.filter(([min])=>qty>=min).length;
  const params = new URLSearchParams({product:"Massager customization ("+qty+" units)",quantity:String(qty)});
  const checklistText = ["Massager quote request", "Order quantity: "+qty+" units of one model",...checklist.map(x=>"- "+x+": "), "Requested options (specify): ", "Please confirm pricing and lead time."].join("\n");
  function change(next:string){setValue(next);setCopied("");}
  async function copy(){
    try {await navigator.clipboard.writeText(checklistText);setCopied("Checklist copied");}
    catch {setCopied("Select and copy the checklist below.");}
  }

  return <div className="mx-auto max-w-5xl space-y-10 px-5 py-10 sm:px-10 sm:py-14">
    <section className="rounded-3xl border border-violet-200 bg-white p-5 shadow-sm sm:p-8">
      <h2 className={heading}>Check your order</h2>
      <label className="mt-6 block text-sm font-semibold" htmlFor="qty">Units of one model</label>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <input className={"h-12 w-full rounded-xl border border-violet-300 bg-surface px-4 text-lg font-bold sm:w-44"+focus} id="qty" inputMode="numeric" type="number" min="1" step="1" value={value} aria-invalid={!valid} aria-describedby="result" onChange={e=>change(e.target.value)}/>
        <div className="flex gap-2">{[50,300,500].map(n=><button key={n} type="button" aria-pressed={qty===n} onClick={()=>change(String(n))} className={"min-h-11 cursor-pointer rounded-full border px-4 text-sm font-bold "+(qty===n?"border-violet-700 bg-violet-700 text-white":"border-violet-200 bg-white text-violet-800 hover:bg-violet-50")+focus}>{n}</button>)}</div>
      </div>
      <p id="result" role="status" className="mt-5 text-base font-semibold text-violet-800">{!valid?"Enter a positive whole number.":qty<50?"Standard orders start at 50 units. Ask about a sample.":count===4?"All four options can be combined in this order.":count===1?"You can customize the corrugated box with this order.":"Standard product and packaging available."}</p>
      <ul className="mt-4 space-y-2">
        {options.map(([min,title,description])=>{
          const ready=qty>=min;
          return <li key={title} className={"flex cursor-default flex-col gap-2 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between "+(ready?"border-violet-200 bg-violet-50 text-violet-800":"border-zinc-200 bg-zinc-50 text-zinc-700")}>
            <div className="flex min-w-0 items-start gap-2 sm:gap-3"><span className="mt-0.5"><Status ready={ready}/></span><div><h3 className="text-sm font-bold sm:text-base">{title}</h3><p className="mt-1 text-sm text-zinc-600">{description}</p></div></div>
            <span className={"ml-8 shrink-0 self-start rounded-full px-3 py-1 text-xs font-bold sm:ml-0 sm:self-center "+(ready?"bg-violet-700 text-white":"bg-zinc-200 text-zinc-700")}>{ready?"Available":(qty>=300?"Requires ":"Unlocks at ")+min+" units"}</span>
          </li>;
        })}
      </ul>
      <p className="mt-4 text-sm text-zinc-600">These are quantity thresholds. Confirm model compatibility, pricing and lead time before ordering.</p>
    </section>
    <section><h2 className={heading}>Order minimums by quantity</h2>
      <p className="mt-3 text-zinc-700">The same units count toward each option. Use the highest minimum among your choices.</p>
      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-5 font-semibold text-violet-950">
        <span>Logo (500)</span><span>+</span><span>Corrugated box (300)</span><span>=</span><strong className="text-xl text-violet-700">500 units total</strong><span className="text-sm text-zinc-600">instead of 800</span>
      </div>
      <table className="mt-5 w-full overflow-hidden rounded-2xl bg-white text-left text-sm ring-1 ring-violet-100">
        <thead className="bg-violet-50 text-violet-950"><tr><th className="p-4">Units</th><th className="p-4">Options you can combine</th></tr></thead>
        <tbody>{[["50–299","Standard product and packaging"],["300–499","Standard product with a custom corrugated box"],["500+","Device logo, printed retail color box, corrugated box and one custom housing color"]].map(([range,text])=><tr key={range} className="border-t border-violet-100"><th scope="row" className="whitespace-nowrap p-4">{range}</th><td className="p-4">{text}</td></tr>)}</tbody>
      </table>
      
    </section>
    <section aria-labelledby="model-moq">
      <h2 id="model-moq" className={heading}>Compare order minimums by model</h2>
      <table aria-labelledby="model-moq" className="mt-5 w-full table-fixed overflow-hidden rounded-2xl bg-white text-center text-sm ring-1 ring-violet-100">
        <thead className="bg-violet-50 text-violet-950">
          <tr>
            <th scope="col" className="w-[40%] px-2 py-4 text-left sm:px-4">Order type</th>
            {([["802", "Hand & wrist"], ["901", "EMS scalp"]] as const).map(([id, type]) => (
              <th key={id} scope="col" className="py-4">
                <a className={link + focus} href={"/products/jmz-" + id}>JMZ-{id}</a>
                <span className="mt-1 block text-xs font-medium text-zinc-700">{type}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[[50, "Standard order"] as const, ...options].map(([min, label]) => {
            const amount = label === "Custom housing color" ? min + " per color" : min + " units";
            return <tr key={label} className="border-t border-violet-100">
              <th scope="row" className="px-2 py-3 text-left font-semibold sm:px-4">{label}</th>
              <td className="px-1">{amount}</td>
              <td className="px-1">{amount}</td>
            </tr>;
          })}
        </tbody>
      </table>
      <p className="mt-4 rounded-2xl bg-violet-50 p-5 leading-relaxed text-violet-950">
        <strong>Example order: 500 JMZ-802 hand massagers.</strong> Choose one custom housing color, add your logo to each device and use both a printed retail color box and a custom corrugated box. The same 500 units meet all four minimums.
      </p>
    </section>
    <section className="border-t border-violet-200 pt-9">
      <h2 className={heading}>JAMOOZ customization FAQ</h2>
      <div id="faq" className="mt-6 space-y-6">
        {faq.map(({question, answer}) => (
          <section key={question}>
            <h3 className="text-lg font-bold">{question}</h3>
            <p className="mt-2 leading-relaxed text-zinc-700">{answer}</p>
          </section>
        ))}
      </div>
      <p className="mt-4 text-zinc-700">See how the <a className={link} href="/cases/east-asia-jmz-706h-private-label-oem">JMZ-706H private-label project</a> combined a device logo, a retail color box and a localized manual.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a id="quote" aria-disabled={!valid} className={button+" bg-violet-700 text-white hover:bg-violet-800 aria-disabled:opacity-50"} href={valid?"/rfq?"+params+"#rfq-page-form":undefined}>{valid?"Request Quote for "+total+(qty===1?" Unit":" Units"):"Enter a quantity above"}</a>
        <button type="button" disabled={!valid} onClick={copy} className={button+" cursor-pointer border border-violet-300 bg-white text-violet-800 hover:bg-violet-50 disabled:opacity-50"}>{copied === "Checklist copied" ? "Copied ✓" : "Copy Quote Checklist"}</button>
      </div>
      <p role="status" className="mt-2 text-sm text-violet-800">{copied}</p>
      {copied.startsWith("Select")&&<textarea aria-label="Quote checklist" className="w-full rounded-xl border border-violet-200 bg-white p-4" readOnly rows={10} value={checklistText} onFocus={e=>e.target.select()}/>}
      <p className="mt-6 text-sm"><a className={link} href="/custom">Explore customization</a> · <a className={link} href="/oem-odm">Review the OEM process</a></p>
    </section>
  </div>;
}
