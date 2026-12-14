import type { Metadata } from "next";
import { getAllRepos, allTopics, nowMs, GITHUB_ACCOUNTS, GITHUB_USER } from "@/lib/repos";
import ReposExplorer from "@/components/ReposExplorer";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";

export const revalidate = 120;

export const metadata: Metadata = {
  title: "Public repositories",
  description:
    "Every public open-source repository by Dev Borah (bitzzdev), mirrored on GitHub and GitLab: name, description, tags, languages, and full in-browser code browsing.",
  alternates: { canonical: "https://bitz.is-a.dev/repos" },
  openGraph: {
    type: "website",
    url: "https://bitz.is-a.dev/repos",
    siteName: "Bitz: Dev Borah",
    title: "Public repositories | Dev Borah",
    description:
      "Browse every public repository by Dev Borah (bitzzdev): filter by tags, read the README, and explore the code in your browser.",
    images: [
      {
        url: "https://bitz.is-a.dev/favicon.png",
        width: 512,
        height: 512,
        alt: "Dev Borah repositories — open source projects and code",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Public repositories | Dev Borah",
    description:
      "Browse every public repository by Dev Borah (bitzzdev): filter by tags, read the README, and explore the code in your browser.",
    images: ["https://bitz.is-a.dev/favicon.png"],
  },
};

export default async function ReposPage() {
  const { repos, source, githubOk, githubLiveAccounts, degraded } = await getAllRepos();
  const topics = allTopics(repos);
  const now = nowMs();

  const canonicalNames = [...new Set(repos.map((repo) => repo.name))];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://bitz.is-a.dev/repos#page",
        url: "https://bitz.is-a.dev/repos",
        name: "Public repositories | Dev Borah",
        description:
          "Every public open-source repository by Dev Borah (bitzzdev), mirrored on GitHub and GitLab.",
        isPartOf: { "@id": "https://bitz.is-a.dev/#website" },
        about: { "@id": "https://bitz.is-a.dev/#person" },
        mainEntity: { "@id": "https://bitz.is-a.dev/repos#list" }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://bitz.is-a.dev" },
          { "@type": "ListItem", position: 2, name: "Repositories", item: "https://bitz.is-a.dev/repos" }
        ]
      },
      {
        "@type": "ItemList",
        "@id": "https://bitz.is-a.dev/repos#list",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: canonicalNames.length,
        itemListElement: canonicalNames.map((name, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `https://bitz.is-a.dev/repos/${encodeURIComponent(name)}`,
          name
        }))
      }
    ]
  };

  return (
    <>
      <div className="rails" aria-hidden="true" />
      <SiteHeader base="/" />

      <main>
        <JsonLd data={jsonLd} />
        <section className="am-section repos-page" aria-labelledby="repos-heading">
          <div className="am-inner">
            <div className="am-section-head">
              <span className="am-eyebrow">/SOURCE</span>
              <h1 className="am-h2" id="repos-heading">
                Public repositories ({repos.length})
              </h1>
              <p className="am-desc">
                Everything I publish, open source, in one place. Repositories are served
                live from GitHub with an automatic fallback to the GitLab mirror when the
                GitHub account is unavailable. Open any repository to browse its code,
                README, commits, branches, and tags right here.
              </p>
              <div className="repos-source-links">
                {GITHUB_ACCOUNTS.map((account) => (
                  <span
                    key={account}
                    className="repos-source-item"
                  >
                    <span
                      className={`repos-dot${githubLiveAccounts.includes(account) ? " is-live" : ""}`}
                      aria-hidden="true"
                    />
                    <a href={`https://github.com/${account}`} target="_blank" rel="noreferrer">
                      github.com/{account}
                    </a>
                    {!githubLiveAccounts.includes(account) && githubOk && (
                      <span className="repos-source-state">not live</span>
                    )}
                    {!githubOk && account === GITHUB_USER && (
                      <span className="repos-source-state">flagged, using gitlab mirror</span>
                    )}
                  </span>
                ))}
                <span className="repos-source-item">
                  <span className={`repos-dot is-live`} aria-hidden="true" />
                  <a href="https://gitlab.com/bitzzdev" target="_blank" rel="noreferrer">
                    gitlab.com/bitzzdev
                  </a>
                  {source === "gitlab" && <span className="repos-source-state">live</span>}
                </span>
              </div>
            </div>

            <ReposExplorer
              repos={repos}
              topics={topics}
              source={source}
              githubOk={githubOk}
              degraded={degraded}
              now={now}
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
