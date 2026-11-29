import { useId } from "react";

/** Original, decorative PEZVO process artwork. The adjacent copy describes each step. */
export default function JourneyIllustration({ step }: { step: number }) {
  const id = useId().replace(/:/g, "");
  return <svg className="pz-journey-art" viewBox="0 0 600 430" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-fabric`} x1="200" y1="100" x2="390" y2="370" gradientUnits="userSpaceOnUse"><stop stopColor="#fffef8" /><stop offset="1" stopColor="#dce5dc" /></linearGradient>
      <linearGradient id={`${id}-bag`} x1="190" y1="170" x2="390" y2="390" gradientUnits="userSpaceOnUse"><stop stopColor="#e9dfc9" /><stop offset="1" stopColor="#c7b99b" /></linearGradient>
      <linearGradient id={`${id}-cover`} x1="180" y1="90" x2="400" y2="370" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" stopOpacity=".52" /><stop offset="1" stopColor="#fff" stopOpacity=".08" /></linearGradient>
      <radialGradient id={`${id}-glow`}><stop stopColor="#eaf0e5" /><stop offset="1" stopColor="#eaf0e5" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="300" cy="225" rx="245" ry="195" fill={`url(#${id}-glow)`} />
    <ellipse cx="300" cy="382" rx="160" ry="12" fill="#28574b" fillOpacity=".09" />
    <circle cx="300" cy="222" r="166" stroke="#8baba0" strokeOpacity=".3" />
    <path d="M118 236a183 183 0 0 1 332-117M466 271a183 183 0 0 1-288 98" stroke="#8baba0" strokeOpacity=".3" strokeDasharray="3 9" strokeLinecap="round" />

    <g className={`pz-journey-shirt pz-journey-shirt-${step}`}>
      <path d="M280 69c0-20 31-20 31 0 0 10-14 14-14 23" stroke="#b88d4c" strokeWidth="4" strokeLinecap="round" />
      <path d="m297 92-88 48c-7 4-5 13 4 13h172c9 0 11-9 4-13l-92-48Z" fill="#b88d4c" fillOpacity=".13" stroke="#b88d4c" strokeWidth="3" />
      <path d="m253 120-49 18-53 77 46 33 27-37-7 148q80 18 160 0l-7-148 27 37 46-33-53-77-49-18Z" fill={`url(#${id}-fabric)`} stroke="#a4b6a6" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="m253 120 44 31-30 29-22-51m96-9-44 31 30 29 22-51" fill="#fdfcf5" stroke="#a4b6a6" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M297 153v213M224 211l5-35m141 35-5-35M218 348q78 17 157 0" stroke="#b7c4b5" strokeWidth="1.3" />
      {[197, 229, 261, 293, 325].map(y => <circle key={y} cx="302" cy={y} r="2" fill="#9aafa1" />)}
      <path d="M323 195h32v32q-16 15-32 0v-32Z" stroke="#b7c4b5" strokeWidth="1.4" />
      <path className="pz-journey-crease" d="m246 215 15 28-12 28m91 17 12 26-11 16" stroke="#b6c1b1" strokeWidth="1.3" strokeLinecap="round" />
    </g>

    {step === 0 && <g className="pz-journey-prop pz-journey-phone">
      <rect x="380" y="153" width="137" height="211" rx="19" fill="#f9f8f0" stroke="#174d52" strokeWidth="3" />
      <rect x="426" y="164" width="46" height="5" rx="2.5" fill="#174d52" />
      <rect x="395" y="189" width="107" height="54" rx="5" fill="#e7eee5" />
      <path d="M434 203h29v25h-29zM434 210h29m-22-11v8m15-8v8" stroke="#174d52" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m442 219 4 4 7-8" className="pz-journey-check" stroke="#174d52" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
      <path d="M400 260h76m-76 13h56" stroke="#93a89c" strokeWidth="3" strokeLinecap="round" />
      <rect x="395" y="293" width="107" height="36" rx="18" fill="#073d4b" />
      <path d="M437 311h22m-6-6 6 6-6 6" stroke="#fffdf5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M435 348h28" stroke="#a3b5a9" strokeWidth="3" strokeLinecap="round" />
    </g>}

    {step === 1 && <g className="pz-journey-prop pz-journey-bag">
      <path d="M203 204h194l18 169q-115 19-230 0l18-169Z" fill={`url(#${id}-bag)`} stroke="#aa9d80" strokeWidth="1.5" />
      <path d="M251 224v-40c0-62 98-62 98 0v40" stroke="#aa9d80" strokeWidth="13" strokeLinecap="round" />
      <path d="M251 224v-40c0-62 98-62 98 0v40" stroke="#eee5cf" strokeWidth="8" strokeLinecap="round" />
      <path d="m205 217-4 143m194-143 4 143" stroke="#b1a385" strokeWidth="1.5" />
      <text x="300" y="295" textAnchor="middle" fill="#073d4b" fontFamily="Arial, sans-serif" fontSize="27" fontWeight="700" letterSpacing="4">PEZVO</text>
      <text x="300" y="318" textAnchor="middle" fill="#32585a" fontFamily="Georgia, serif" fontSize="13" fontStyle="italic">Freshness, Delivered.</text>
      <path d="M226 348q35-20 74 0t74 0" stroke="#7ba8a2" strokeWidth="5" strokeLinecap="round" opacity=".6" />
    </g>}

    {step === 2 && <>
      <g className="pz-journey-steam" stroke="#fffef6" strokeWidth="4" strokeLinecap="round">
        <path d="M382 254c-35-16 19-29-13-48" /><path d="M405 243c-34-18 17-31-11-48" /><path d="M428 234c-31-16 13-31-13-43" />
      </g>
      <g className="pz-journey-prop pz-journey-steamer">
        <path d="m405 273 22-29c4-5 11-7 18-3l33 20c7 4 9 11 5 18l-18 28Z" fill="#174d52" stroke="#073d4b" strokeWidth="1.5" />
        <path d="m410 268 48 29-17 14-37-23c-5-3-2-15 6-20Z" fill="#cbb58d" />
        <path d="m455 298 12 57c2 10-16 17-20 6l-17-52" fill="#174d52" stroke="#073d4b" strokeWidth="1.5" />
        <path d="M457 367c1 18 48 5 55 24" stroke="#648581" strokeWidth="3" strokeLinecap="round" />
        <path d="m416 272 33 20" stroke="#f5ecda" strokeWidth="2" strokeLinecap="round" />
      </g>
    </>}

    {step === 3 && <g className="pz-journey-prop pz-journey-cover">
      <path d="m297 99-104 58-10 211q114 25 228 0l-10-211-104-58Z" fill={`url(#${id}-cover)`} stroke="#98b0a1" strokeWidth="1.6" />
      <path d="M297 101v269m-103-18q104 20 207 0" stroke="#c6d1c0" strokeWidth="1.3" />
      <path d="m351 152 23 32" stroke="#b88d4c" strokeWidth="1.5" />
      <rect x="356" y="183" width="74" height="99" rx="4" fill="#073d4b" transform="rotate(-8 356 183)" />
      <circle cx="397" cy="216" r="17" fill="#d6bd8b" />
      <path d="m389 216 5 5 11-12" className="pz-journey-check" stroke="#073d4b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
      <text x="399" y="251" textAnchor="middle" fill="#f7f6ed" fontFamily="Arial, sans-serif" fontSize="10" letterSpacing="1.5" transform="rotate(-8 399 251)">PEZVO</text>
    </g>}
  </svg>;
}
