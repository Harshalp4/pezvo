import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const pin = new URL(req.url).searchParams.get("pincode") || "";
  if (!/^\d{6}$/.test(pin)) return NextResponse.json({serviceable:false,name:null,message:"Enter a valid 6-digit pincode."},{status:400});
  const base = (process.env.NEXT_PUBLIC_PEZVO_API_BASE_URL || "").replace(/\/$/, "");
  if (base) {
    try {
      const res = await fetch(`${base}/api/service-zones/check/${pin}`,{cache:"no-store",signal:AbortSignal.timeout(10000)});
      const body = await res.json();
      if (res.ok && body?.data && typeof body.data.serviceable === "boolean") {
        const zone = body.data;
        // Legacy APIs can still list the previous service areas. Only an explicit
        // Dombivli East zone may confirm availability on this site.
        if (zone.serviceable && /dombivli\s*(east|\(e\))/i.test(zone.name || "")) {
          return NextResponse.json({serviceable:true,name:zone.name,message:"Pickup is available in Dombivli East. Our team will confirm your exact address and slot."});
        }
        return NextResponse.json({serviceable:false,name:null,message:"We currently serve Dombivli East only. Please contact our team to check your exact address."});
      }
    } catch { /* Do not turn a local pincode list into a confirmed booking area. */ }
  }
  return NextResponse.json({serviceable:false,name:null,message:"We currently serve Dombivli East. Live availability is unavailable; please call our team to confirm pickup for your address."},{status:503});
}
