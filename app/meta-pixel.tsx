"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

declare global {
  interface Window {
    fbq?: (...args: (string | number)[]) => void;
  }
}

const pixelId = "1688235379763885";

export default function MetaPixel() {
  const pathname = usePathname();
  const currentPath = useRef(pathname);
  const initialized = useRef(false);

  useEffect(() => {
    currentPath.current = pathname;
    if (initialized.current && window.fbq) window.fbq("track", "PageView");
  }, [pathname]);

  const initialize = useCallback(() => {
    if (initialized.current || !window.fbq) return;
    initialized.current = true;
    window.fbq("init", pixelId);
    window.fbq("track", "PageView");
  }, []);

  return <>
    <Script id="meta-pixel-base" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window,document);`}
    </Script>
    <Script src="https://connect.facebook.net/en_US/fbevents.js" strategy="afterInteractive" onReady={initialize} />
    <noscript><img height="1" width="1" style={{ display: "none" }} src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`} alt="" /></noscript>
  </>;
}
