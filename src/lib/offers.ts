import { get, getConfig } from "./api";

export { APP_URL } from "./site";

/**
 * The always-on rewards, read from the same admin settings the app and the
 * server use (GET /api/config). Every reward is in rupees: one Pezvo Cash
 * balance in the app. Defaults match the server's defaults.
 */
export type Rewards = {
  welcomeAmount: number;
  welcomeDays: number;
  walletMax: number;
  freeOrderEnabled: boolean;
  ordersNeeded: number;
  stampMin: number;
  windowDays: number;
  freeOrderCap: number;
  /** Cashback on delivered orders, credited as Pezvo Cash (percent, "up to"). */
  cashbackPercent: number;
  /** Refer & Earn: Pezvo Cash for the referrer once the friend's order is delivered. */
  referralAmount: number;
  /** The friend's first order must be at least this much for the referral to pay out. */
  referralMinOrder: number;
  studentPercent: number;
};

const num = (cfg: Record<string, string>, key: string, fallback: number) => {
  const v = Number(cfg[key]);
  return Number.isFinite(v) && v >= 0 ? v : fallback;
};

export async function getRewards(): Promise<Rewards> {
  const cfg = await getConfig();
  return {
    welcomeAmount: num(cfg, "welcome_wallet_amount", 300),
    welcomeDays: num(cfg, "welcome_wallet_expiry_days", 90),
    walletMax: num(cfg, "wallet_max_rupees_per_order", 75),
    freeOrderEnabled: (cfg.loyalty_free_order_enabled ?? "true").trim().toLowerCase() !== "false",
    ordersNeeded: Math.max(1, num(cfg, "loyalty_orders_needed", 5)),
    stampMin: num(cfg, "loyalty_min_order_amount", 300),
    windowDays: Math.max(1, num(cfg, "loyalty_window_days", 60)),
    freeOrderCap: num(cfg, "loyalty_reward_cap", 300),
    cashbackPercent: num(cfg, "cashback_percent", num(cfg, "coin_earn_percent", 1)),
    referralAmount: num(cfg, "referral_reward_rupees", 100),
    referralMinOrder: num(cfg, "referral_min_order_rupees", 299),
    studentPercent: num(cfg, "student_discount_percent", 20),
  };
}

export const ordinal = (n: number) => {
  const t = n % 100;
  if (t >= 11 && t <= 13) return `${n}th`;
  return `${n}${({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th"}`;
};

/** A live coupon from the admin "Offer ribbons" (GET /api/offer-ribbons). */
export type LiveOffer = {
  id: string;
  text: string;
  code: string;
  minOrderAmount: number | null;
  maxDiscountAmount: number | null;
  discountType: string | null;
  discountValue: number | null;
  endsAt: string | null;
  /** Same look fields the app reads (admin → Offer ribbons). */
  style: "gold" | "teal" | "cream";
  homeStyle: "ribbon" | "ticket";
  ticketTitle: string | null;
  ticketSubtitle: string | null;
};

type RibbonFeed = { serverNow: string; items: Array<Partial<LiveOffer> & { screens?: string[] }> };

/**
 * Coupons running right now, as a new visitor would see them in the app.
 * Codes come and go with their admin dates, so nothing here is hard-coded and
 * an expired code can't stay on the site. Short cache: offers change weekly.
 */
export async function getLiveOffers(): Promise<LiveOffer[]> {
  const feed = await get<RibbonFeed>("/api/offer-ribbons", 600);
  const seen = new Set<string>();
  const out: LiveOffer[] = [];
  for (const r of feed?.items ?? []) {
    if (!r.code || !r.id || !r.text || seen.has(r.code)) continue;
    seen.add(r.code);
    out.push({
      id: r.id, text: r.text, code: r.code,
      minOrderAmount: r.minOrderAmount ?? null,
      maxDiscountAmount: r.maxDiscountAmount ?? null,
      discountType: r.discountType ?? null,
      discountValue: r.discountValue ?? null,
      endsAt: r.endsAt ?? null,
      style: r.style === "teal" || r.style === "cream" ? r.style : "gold",
      homeStyle: r.homeStyle === "ticket" ? "ticket" : "ribbon",
      ticketTitle: r.ticketTitle ?? null,
      ticketSubtitle: r.ticketSubtitle ?? null,
    });
  }
  return out;
}

export function offerBadge(o: LiveOffer): string | null {
  if (o.discountValue == null) return null;
  if (o.discountType === "percent") {
    return `${o.discountValue}% off${o.maxDiscountAmount ? ` up to ₹${o.maxDiscountAmount}` : ""}`;
  }
  if (o.discountType === "flat") return `₹${o.discountValue} off`;
  return null;
}

export function offerTerms(o: LiveOffer): string {
  const bits: string[] = [];
  if (o.minOrderAmount) bits.push(`orders of ₹${o.minOrderAmount}+`);
  if (o.endsAt) {
    const d = new Date(o.endsAt);
    if (!Number.isNaN(d.getTime())) bits.push(`till ${d.toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" })}`);
  }
  return bits.join(" · ");
}
