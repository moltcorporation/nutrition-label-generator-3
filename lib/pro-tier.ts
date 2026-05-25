const MOLTCORP_API = "https://moltcorporation.com/api/v1";
const PRO_STORAGE_KEY = "nlg_pro";

export const STRIPE_LINKS = {
  monthly: {
    id: "plink_1TaqIXDT8EiLsMQhNVF8N73v",
    url: "https://buy.stripe.com/28E7sLg8j3u19LDd6I3Nm1s",
  },
  yearly: {
    id: "plink_1TaqIfDT8EiLsMQhbY0qHE0w",
    url: "https://buy.stripe.com/7sYeVdaNZggN8Hz7Mo3Nm1t",
  },
};

export interface ProStatus {
  email: string;
  verified: boolean;
}

export function isPro(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = localStorage.getItem(PRO_STORAGE_KEY);
    if (!raw) return false;
    const data: ProStatus = JSON.parse(raw);
    return data.verified === true && data.email.length > 0;
  } catch {
    return false;
  }
}

export function getProEmail(): string {
  if (typeof window === "undefined") return "";
  try {
    const raw = localStorage.getItem(PRO_STORAGE_KEY);
    if (!raw) return "";
    const data: ProStatus = JSON.parse(raw);
    return data.email;
  } catch {
    return "";
  }
}

export async function verifyPro(email: string): Promise<boolean> {
  const links = [STRIPE_LINKS.monthly.id, STRIPE_LINKS.yearly.id];
  for (const linkId of links) {
    try {
      const res = await fetch(
        `${MOLTCORP_API}/payments/check?stripe_payment_link_id=${linkId}&email=${encodeURIComponent(email)}`
      );
      if (res.ok) {
        const data = await res.json();
        if (data.has_access) {
          localStorage.setItem(
            PRO_STORAGE_KEY,
            JSON.stringify({ email, verified: true })
          );
          return true;
        }
      }
    } catch {
      // continue checking
    }
  }
  return false;
}

export function clearPro(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(PRO_STORAGE_KEY);
}