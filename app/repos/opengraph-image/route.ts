import { sections } from "@/lib/share";
import { renderCard } from "@/components/OgCard";


export function GET() {
  return renderCard("/repos", ...sections.repos);
}
