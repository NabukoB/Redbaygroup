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

// On a computer, WhatsApp Web asks visitors who are not signed in to scan a code first, and many give up there.
// So computers get a small box instead (components/whatsapp-box.tsx): a QR code for their phone, the number,
// WhatsApp Web for those already signed in, and the form. Phones open WhatsApp straight away.
export const WA_BOX_EVENT = "rb:whatsapp";

export const onComputer = (): boolean => {
  try {
    return isComputer(navigator.userAgent, matchMedia("(pointer: coarse)").matches);
  } catch {
    return false;
  }
};

// Used by the forms' WhatsApp buttons, which open WhatsApp from code rather than a link
export function openWhatsApp(href: string): void {
  if (onComputer()) window.dispatchEvent(new CustomEvent(WA_BOX_EVENT, { detail: href }));
  else window.open(href, "_blank", "noopener");
}

// The message inside a wa.me link, for showing in the box
export const messageOf = (href: string): string => {
  const m = /^https:\/\/wa\.me\/\d+(?:\?(.*))?$/.exec(href);
  return m ? (new URLSearchParams(m[1] ?? "").get("text") ?? "") : "";
};
