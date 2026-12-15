import { sections } from "@/lib/share";
import { renderCard } from "@/components/OgCard";


export async function GET() {
  return renderCard("/repos", ...sections.repos);
}
