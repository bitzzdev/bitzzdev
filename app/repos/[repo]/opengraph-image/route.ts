import { renderCard } from "@/components/OgCard";


const VALID_NAME = /^[A-Za-z0-9._-]{1,120}$/;

export async function GET(_request: Request, { params }: { params: Promise<{ repo: string }> }) {
  const { repo } = await params;
  if (!VALID_NAME.test(repo)) return new Response(null, { status: 404 });
  const name = repo;
  return renderCard("/repos/" + name, name, "Source code, commits and branches", "Repository");
}
