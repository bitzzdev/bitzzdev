// These original JPEG URLs are static files in public/gallery.
// Keep those asset URLs working and give their HTML pages separate slugs.
export function gallerySlug(filename: string) {
  return /^(nature1|nature2)\.jpg$/.test(filename) ? filename.slice(0, -4) : filename;
}

export function galleryPath(filename: string) {
  return "/gallery/" + encodeURIComponent(gallerySlug(filename));
}
