import { useEffect, useRef } from 'react';

export default function LanguagePicker({de,it,onOpen}:{de:string;it:string;onOpen:()=>void}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: Event) => {
      const menu = ref.current;
      if (menu && !menu.contains(event.target as Node)) menu.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
    };
  }, []);
  return (
    <details ref={ref} className="group relative shrink-0" onToggle={e=>{if(e.currentTarget.open) onOpen()}}
      onKeyDown={e=>{if(e.key==='Escape'){e.currentTarget.open=false;e.currentTarget.querySelector('summary')?.focus()}}}>
      <summary aria-label="Change language, English" className="flex h-11 cursor-pointer list-none items-center gap-1.5 text-xs font-bold tracking-wide text-zinc-700 transition hover:text-violet-700 group-open:text-violet-700 [&::-webkit-details-marker]:hidden">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>
        EN
        <svg width="12" height="12" viewBox="0 0 12 12" className="transition group-open:rotate-180" aria-hidden><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>
      </summary>
      <div className="absolute right-0 top-full mt-2 w-44 rounded-2xl border border-zinc-100 bg-white p-1.5 text-sm shadow-xl shadow-black/15">
        <button className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-violet-50 px-3 py-3 font-semibold text-violet-700" aria-current="true" onClick={()=>{if(ref.current)ref.current.open=false}}>English <span aria-hidden>✓</span></button>
        {([['de','Deutsch',de],['it','Italiano',it]] as const).map(([code,name,path])=>
          <a key={code} href={'https://www.jmz.global'+path} lang={code} hrefLang={code} className="block rounded-xl px-3 py-3 font-medium text-zinc-700 hover:bg-zinc-50 hover:text-violet-700">{name}</a>)}
      </div>
    </details>
  );
}
