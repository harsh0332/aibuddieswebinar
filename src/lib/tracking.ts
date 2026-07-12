export const initUtmTracking = () => {
  if (typeof window === "undefined") return;
  const urlParams = new URLSearchParams(window.location.search);
  const utms = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  utms.forEach((key) => {
    const val = urlParams.get(key);
    if (val) {
      sessionStorage.setItem(key, val);
    }
  });
};

export const getUtmLink = (baseUrl: string): string => {
  if (typeof window === "undefined") return baseUrl;
  const utms = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const params = new URLSearchParams();
  utms.forEach((key) => {
    const val = sessionStorage.getItem(key);
    if (val) {
      params.append(key, val);
    }
  });
  const paramString = params.toString();
  if (paramString) {
    return baseUrl.includes("?") ? `${baseUrl}&${paramString}` : `${baseUrl}?${paramString}`;
  }
  return baseUrl;
};

export const triggerMetaPixel = (eventName: string, data: Record<string, unknown> = {}) => {
  if (typeof window !== "undefined") {
    // Push to dataLayer for GTM
    const win = window as Window & typeof globalThis & {
      dataLayer?: Record<string, unknown>[];
      fbq?: (event: string, name: string, properties?: Record<string, unknown>) => void;
    };
    const dataLayer = win.dataLayer || [];
    dataLayer.push({
      event: eventName,
      ...data,
    });
    
    // Call Meta Pixel direct event handler
    const fbq = win.fbq;
    if (typeof fbq === "function") {
      fbq("track", eventName, data);
    }
    console.log(`[Pixel & dataLayer] Fired: ${eventName}`, data);
  }
};

export const handleCtaRedirect = (e: React.MouseEvent<HTMLAnchorElement>, baseUrl: string) => {
  e.preventDefault();
  
  // Fire Meta Pixel & GTM custom events
  triggerMetaPixel("InitiateCheckout", {
    value: 9,
    currency: "INR",
    content_name: "AI Creator Stack Workshop",
    content_category: "Workshop Registration",
  });
  
  const targetUrl = getUtmLink(baseUrl);
  
  // 150ms delay to let analytics complete payload delivery
  setTimeout(() => {
    window.location.href = targetUrl;
  }, 150);
};
