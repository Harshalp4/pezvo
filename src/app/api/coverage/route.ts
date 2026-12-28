import { NextResponse } from "next/server";

/** Kalyan-Dombivli zones only; legacy Navi Mumbai zones in the API must never confirm a pickup. */
const SERVED_ZONE = /\b(dombivli|kalyan)\b/i;

export async function GET(req: Request) {
  const pin = new URL(req.url).searchParams.get("pincode") || "";
  if (!/^\d{6}$/.test(pin)) return NextResponse.json({serviceable:false,name:null,message:"Enter a valid 6-digit pincode."},{status:400});
  const base = (process.env.NEXT_PUBLIC_PEZVO_API_BASE_URL || "").replace(/\/$/, "");
  if (base) {
    try {
      const res = await fetch(`${base}/api/service-zones/check/${pin}`,{cache:"no-store",signal:AbortSignal.timeout(10000)});
      const body = await res.json();
      // The API answers { isServiceable, zoneName }; older builds used { serviceable, name }.
      const data = body?.data;
      const serviceable = typeof data?.isServiceable === "boolean" ? data.isServiceable : data?.serviceable;
      const name: string | null = data?.zoneName ?? data?.name ?? null;
      if (res.ok && typeof serviceable === "boolean") {
        if (serviceable && name && SERVED_ZONE.test(name)) {
          return NextResponse.json({serviceable:true,name,message:`Pickup is available for ${pin} (${name}). Book in the app and choose a slot.`});
        }
        return NextResponse.json({serviceable:false,name:null,message:"Pickup isn't open for this pincode yet. Today we serve all of 421204 (Dombivli East). Call or WhatsApp us to check your address."});
      }
    } catch { /* Do not turn a local pincode list into a confirmed booking area. */ }
  }
  return NextResponse.json({serviceable:false,name:null,message:"We serve pincode 421204 (Dombivli East). Live availability is unavailable right now; please call our team to confirm pickup for your address."},{status:503});
}
