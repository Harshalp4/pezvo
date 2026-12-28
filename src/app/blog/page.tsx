import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import JournalIndex from "@/components/journal/JournalIndex";
export const metadata: Metadata = { title: "Care Journal: Saree, Blazer & Garment Care Guides", description: "Garment care guides from PEZVO in Dombivli East: storing silk sarees, blazer care, monsoon storage, wedding outfit aftercare and how care quotes work.", alternates: { canonical: "/blog" } };
export default function BlogPage() {
  return <><PageHeader kicker="THE CARE JOURNAL" lead="Know your clothes." accent="Care for them well." sub="Thoughtful reads for the pieces you wear every day, and the ones you keep for special days." image="/gallery/dryclean-rack.webp"/><section className="section"><div className="wrap"><JournalIndex/></div></section></>;
}
