"use client";

import { useEffect, useRef, useState } from "react";
import "./ScalpDemo.css";

export default function ScalpDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [demo, setDemo] = useState<string | null>(null);

  useEffect(() => {
    function closeFromFrame(event: MessageEvent) {
      if (event.data === "jmz901-close" && event.source === dialog.current?.querySelector("iframe")?.contentWindow) dialog.current?.close();
    }
    window.addEventListener("message", closeFromFrame);
    return () => window.removeEventListener("message", closeFromFrame);
  }, []);

  function openDemo(hash: string) {
    setDemo(hash);
    dialog.current?.showModal();
  }

  return (
    <>
      <button type="button" onClick={() => openDemo("")} id="view3"><svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none"><path d="M12 2 22 7v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10"/></svg>Try the 3D Demo</button><div id="demoLinks"><button type="button" onClick={() => openDemo("#colors")} data-demo="colors"><i></i>Try 6 colors</button><button type="button" onClick={() => openDemo("#oil")} data-demo="oil"><svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none"><path d="M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13ZM8 15q0 3 3 3"/></svg>Eject oil tank</button><button type="button" onClick={() => openDemo("#usb")} data-demo="usb"><svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none"><path d="M8 9V3h8v6M5 9h14v5q0 4-4 4H9q-4 0-4-4ZM12 18v5"/></svg>Plug in USB-C</button></div>
      <dialog ref={dialog} id="show3" aria-label="JMZ-901 interactive 3D demo" onClose={() => setDemo(null)}>
        <header>JMZ-901 <small>Interactive 3D Demo</small>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
        </header>
        {demo !== null && (
          <iframe title="Interactive product" sandbox="allow-scripts" src={"/demos/jmz-901.html" + demo} />
        )}
      </dialog>
    </>
  );
}
