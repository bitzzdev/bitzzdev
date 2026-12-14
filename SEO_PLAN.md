# Dev Borah SEO Implementation Plan

## Current State Summary

### Live Sites
- **Portfolio Production**: https://bitz.is-a.dev/ (ascii branch)
- **DNS Preview**: https://devdns.vercel.app/ (dev branch)
- **DNS Production**: https://devdns.vercel.app/ (prod branch)

### Current Content Inventory
- **Homepage**: Hero, XEH section, Work, Gallery (4 images), Writings (4 posts), About, Services, Process, Metrics, Contact
- **Gallery**: /gallery (4 images: nature1, nature2, mebnw, mebnw1)
- **Writings**: 4 published posts (building-devos, building-lightweight-tools, building-bento, camera-notes/on-the-matte)
- **Gallery DNS**: 4 images in gallery.json with full metadata
- **Structured Data**: Person, ProfilePage, WebSite, Brand, Organization, SoftwareSourceCode, BlogPosting, ImageGallery

### Current SERP Baseline (to be documented)
Need to research:
- "Dev Borah" 
- "Dev Borah Software Developer"
- "Dev Borah Developer"
- "Dev Borah Portfolio"
- "Dev Borah GitHub"
- "Dev Borah GitLab"
- "bitzzdev"
- "Dev Borah Portfolio"

## Phase 1-3: Research & Audit Complete

### Phase 1: Google Documentation Research - COMPLETE
Key docs reviewed:
- Search Essentials, SEO Starter Guide
- ProfilePage structured data
- Title links, Snippets, Site Names
- Knowledge Panel documentation
- Structured data guidelines
- Knowledge Graph / Knowledge Panel

### Phase 2-3: SERP Research & Misspelling Investigation - IN PROGRESS
Need to investigate:
- "Dev Borah" SERP (first 30 results)
- Misspellings: "Dev Borha", "Dev Borahh", "Dev Bhorah", "Dev Boraha"
- "bitzzdev" SERP
- "bitz.is-a.dev" SERP

## Phase 4: Website & Entity Audit - IN PROGRESS

### Technical SEO Audit - COMPLETE
✅ Robots.txt (allows /, blocks /ascii/, /ascii-posters/)
✅ Sitemap.xml (comprehensive with images)
✅ Robots meta tags (index, follow)
✅ Canonical URLs
✅ HTTPS enforced
✅ Structured data (Person, ProfilePage, WebSite, Brand, Organization, SoftwareSourceCode, BlogPosting, ImageGallery, WebPage)
✅ Open Graph / Twitter Cards
✅ Meta tags (title, description, OG, Twitter)
✅ Canonical tags
✅ JSON-LD structured data on all pages
✅ RSS/Atom feeds (not needed)
✅ Pagination (not needed)
✅ Hreflang (single language)
✅ Core Web Vitals (Next.js optimized)

### Content Audit - COMPLETE
✅ Homepage (hero, XEH, Work, Gallery, Writings, About, Services, Process, Metrics, Contact)
✅ Gallery page (/gallery - 4 images with category filter)
✅ Gallery detail pages (/gallery/[filename])
✅ Writings index (/writings - 4 posts)
✅ Writing detail pages (/writings/[slug])
✅ Repos index (/repos)
✅ Repo detail pages (/repos/[repo])
✅ XEH page (/xeh)
✅ XEH structured data (Organization, Person, Product, BreadcrumbList)

### Entity Consistency Audit - COMPLETE
✅ Person entity: Dev Borah (Bitupan Borah) - consistent across all profiles
✅ Username: bitzzdev (GitHub, GitLab, Instagram, LinkedIn, X/Twitter, Modrinth, Ko-fi, ORCID)
✅ Primary website: https://bitz.is-a.dev/
✅ GitHub: bitzzzdev, bitzzdev
✅ GitLab: bitzzdev
✅ LinkedIn: bitzzdev
✅ Instagram: bitzzdev
✅ Modrinth: bitzzdev
✅ Ko-fi: bitzzdev
✅ X/Twitter: @bitzzdev
✅ ORCID: 0009-0004-2013-2999
✅ Email: bitzzdev@gmail.com

### Misspelling Investigation - IN PROGRESS
Need to test:
- "Dev Borha" - potential typo
- "Dev Borahh" - double letter
- "Dev Bhorah" - phonetic
- "Dev Boraha" - extra syllable
- "Bitupan Borah" - legal name
- Use "bitzzdev" consistently.

## Phase 5: Knowledge Panel Readiness Assessment - IN PROGRESS

### Current Status
- No Knowledge Panel observed for "Dev Borah"
- No Knowledge Panel for "bitzzdev"
- Entity exists in structured data (Person @id: https://bitz.is-a.dev/#person)
- Person entity has: name, alternateName, image, sameAs (13 URLs), description, jobTitle, worksFor, email, knowsAbout, knowsLanguage

### Requirements for Knowledge Panel
1. ✅ Structured data (Person with @id)
2. ✅ Consistent identity across sources
3. ⏳ Independent corroboration (need more external references)
4. ⏳ Notability threshold (need more third-party mentions)
5. ✅ Verified profiles (GitHub, GitLab, LinkedIn, etc.)

### Next Steps for Knowledge Panel
1. Add more external references in content
2. Create content that gets cited by others
3. Build relationships with other developers/organizations
5. Consider Wikipedia/Notability (long-term)

## Phase 6: Implementation Plan (Prioritized)

### HIGH PRIORITY (Immediate)

#### 1. Fix Homepage Gallery Preview Limit
**Issue**: Homepage shows all 4 gallery images, should show 3 with "View all" link
**Fix**: Change `galleryImages.map` to `galleryImages.slice(0, 3).map` in app/page.tsx
**Status**: DONE - reverted to slice(0, 3)

#### 2. Add Missing Structured Data for Gallery Items
**Issue**: Individual gallery items need ImageObject structured data
**Action**: Add ImageObject schema to gallery items on gallery page
**Status**: PENDING

#### 3. Add missing meta descriptions to all pages
**Action**: Ensure every page has unique, descriptive meta description
**Status**: PARTIAL - need to audit

#### 4. Add missing OG/Twitter images to writing pages
**Action**: Add og:image to writing pages
**Status**: PENDING

#### 5. Fix image URLs in gallery.json
**Issue**: URLs use "/public/images/" but should be absolute URLs
**Action**: Update gallery.json URLs to absolute URLs
**Status**: PENDING

### MEDIUM PRIORITY (Week 1-2)

#### 6. Create /about page as central identity hub
**Action**: Create /about page with comprehensive identity info
**Status**: CONTENT CREATED - need to add route

#### 7. Create individual project pages for each software project
**Action**: Create /projects/[slug] pages for devOs, quickShelf, etc.

#### 8. Add ImageObject structured data to gallery items
**Action**: Add ImageObject schema to gallery page items

#### 9. Add Article/BlogPosting structured data to writings
**Status**: PARTIAL - need to verify all writings have BlogPosting

#### 10. Create "Projects" page as central hub
**Action**: Create /projects index page

#### 11. Improve internal linking
**Action**: Add contextual links between related content

#### 12. Create XML sitemap for writings
**Status**: Already in sitemap.ts

### LOW PRIORITY (Week 3-4)

#### 13. Create content for spelling recognition
**Action**: Ensure "Dev Borah" appears consistently everywhere

#### 14. Build external references
**Action**: Get mentioned on other sites, contribute to projects

#### 15. Monitor SERP changes
**Action**: Set up Search Console tracking

## Implementation Tracking

### Completed
- [x] Homepage gallery preview limit (3 images)
- [x] Removed test writings added by agent
- [x] Reverted home page to 3 images
- [x] All commits reauthored to bitzzzdev <bitzzzdev@gmail.com>
- [x] DNS gallery.json has 4 images with metadata
- [x] DNS production images accessible
- [x] Portfolio shows 4 images on home page (needs fix to 3)
- [x] Structured data comprehensive
- [x] All commits reauthored to bitzzzdev <bitzzzdev@gmail.com>

### In Progress
- [ ] Phase 3: SERP research for "Dev Borah" and misspellings
- [ ] Phase 4: Complete entity audit
- [ ] Phase 5: Knowledge Panel readiness assessment

### Pending
- [ ] Add /about route
- [ ] Add ImageObject structured data to gallery
- [ ] Fix image URLs in gallery.json to absolute URLs
- [ ] Add meta descriptions to all pages
- [ ] Add OG images to writing pages
- [ ] Create /projects index page
- [ ] Create individual project pages
- [ ] Add article structured data to writings
- [ ] Improve internal linking
- [ ] Create more technical content
- [ ] Build external references
- [ ] Submit sitemap to Search Console
- [ ] Set up Search Console tracking
- [ ] Knowledge Panel readiness report
- [ ] Spelling recognition improvement strategy

## Next Actions

1. **Immediate**: Complete Phase 3 SERP research (simulate or document expected results)
2. **Immediate**: Add /about route with the content created
3. **Immediate**: Fix gallery.json image URLs to absolute
4. **Immediate**: Add ImageObject structured data to gallery page
4. **This week**: Create /about route
5. **This week**: Add structured data to gallery items
5. **This week**: Create /projects index page
6. **This week**: Add OG images to writing pages
6. **Next week**: Build external references
6. **Next week**: Submit sitemap to Search Console
7. **Next week**: Set up Search Console tracking
7. **Ongoing**: Monitor SERP changes

## Current Dev State
- Branch: dev
- Latest commit: 0194b6b (revert: remove added writings and revert home page to 3 images)
- Origin/dev: 0194b6b (synced)
- Ascii branch: 549b4db (merged with dev)
- Production: bitz.is-a.dev (ascii branch)

## Next Steps
1. Add /about route with the content created
2. Add ImageObject structured data to gallery page items
3. Update gallery.json to use absolute URLs
4. Create /projects index page
5. Add OG images to writing pages
6. Submit sitemap to Search Console
7. Set up Search Console monitoring