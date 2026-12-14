// On a computer, wa.me shows a "continue to chat" page first. Send computers straight to WhatsApp Web instead,
// with the same number and message. Phones keep wa.me, which opens the app. Kept free of browser globals so it can be tested.

export const isComputer = (userAgent: string, coarsePointer: boolean): boolean =>
  !coarsePointer && !/android|iphone|ipad|ipod|mobile|tablet/i.test(userAgent);

export function toWhatsAppWeb(href: string): string {
  const m = /^https:\/\/wa\.me\/(\d+)(?:\?(.*))?$/.exec(href);
  if (!m) return href;
  const text = new URLSearchParams(m[2] ?? "").get("text");
  const q = new URLSearchParams({ phone: m[1]! });
  if (text) q.set("text", text);
  return `https://web.whatsapp.com/send?${q.toString()}`;
}

// Where a WhatsApp link should go on this device
export const whatsappFor = (href: string): string => {
  try {
    return isComputer(navigator.userAgent, matchMedia("(pointer: coarse)").matches) ? toWhatsAppWeb(href) : href;
  } catch {
    return href;
  }
};
