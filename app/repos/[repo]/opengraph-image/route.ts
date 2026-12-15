import { renderCard } from "@/components/OgCard";
import { getRepo } from "@/lib/repos";

const VALID_NAME = /^[A-Za-z0-9._-]{1,120}$/;

export async function GET(_request: Request, { params }: { params: Promise<{ repo: string }> }) {
  const { repo } = await params;
  if (!VALID_NAME.test(repo)) return new Response(null, { status: 404 });
  const details = await getRepo(repo);
  if (!details) return new Response(null, { status: 404 });
  return renderCard("/repos/" + details.name, details.name, details.description || "Source code, commits and branches", "Repository", { repo: details });
}
