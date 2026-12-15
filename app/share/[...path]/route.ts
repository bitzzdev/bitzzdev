import { renderCard } from "@/components/OgCard";
import { getGalleryImages, getWritingPost } from "@/lib/content";
import { gallerySlug } from "@/lib/gallery-path";
import { sections } from "@/lib/share";

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const [section, slug] = path;
  if (path.length === 1 && section !== "repos" && Object.hasOwn(sections, section)) {
    const [title, subtitle, label] = sections[section as keyof typeof sections];
    return renderCard(section === "home" ? "/" : "/" + section, title, subtitle, label);
  }

  if (path.length === 2 && !slug.startsWith(".") && !slug.includes("/")) {
    const link = "/" + section + "/" + slug;
    if (section === "gallery") {
      const image = (await getGalleryImages()).find(img => !img.hidden && gallerySlug(img.filename) === slug);
      if (image) return renderCard(link, image.title, image.description || image.category, "Gallery");
    }
    if (section === "writings") {
      const post = await getWritingPost(slug);
      if (post?.published && !post.hidden) {
        return renderCard(link, post.title, post.description || post.category, "Writings");
      }
    }
  }
  return new Response(null, { status: 404 });
}
