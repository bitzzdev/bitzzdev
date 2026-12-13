import { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Dev Personal Public License (DPPL-1.0) | bitz.dev",
  description:
    "Dev Personal Public License version 1.0. Private use is credit-free; public/forked changes need visible credit; public repositories need a README contribution credit; commercial use requires a separate paid license from Dev Borah (bitz.dev).",
  alternates: {
    canonical: "https://bitz.is-a.dev/licensepublic",
  },
  openGraph: {
    type: "website",
    url: "https://bitz.is-a.dev/licensepublic",
    siteName: "Bitz: Dev Borah",
    title: "Dev Personal Public License (DPPL-1.0)",
    description:
      "DPPL-1.0 grants credit-free private use. Public/forked changes require visible credit; public repositories need a README contribution credit. Commercial Use requires a separate paid license.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Personal Public License (DPPL-1.0)",
    description:
      "DPPL-1.0 grants credit-free private use. Public/forked changes require visible credit; public repositories need a README contribution credit. Commercial Use requires a separate paid license.",
  },
};

export default function LicensePublicPage() {
  return (
    <>
      <div className="rails" aria-hidden="true" />
      <SiteHeader base="/" />

      <main>
        <section className="am-section license-page" aria-labelledby="licenselp-heading">
          <div className="am-inner">
            <article className="writing-article" style={{ padding: "0 var(--side-pad) var(--side-pad)" }}>
              <header className="writing-header">
                <span className="writing-category">/LICENPUBLIC</span>
                <h1 className="writing-title" id="licenselp-heading">
                  Dev Personal Public License
                </h1>
                <p className="writing-desc">
                  Version 1.0 &middot; Effective date: December 13, 2026
                </p>
              </header>

              <div className="writing-content" style={{ overflowWrap: "break-word", padding: "0 var(--side-pad)" }}>
                <p>
                  <strong>Copyright (c) 2026 Dev Borah (Bitupan Borah).</strong> All rights reserved.
                </p>
                <p>
                  <strong>Licensor:</strong> Dev Borah
                </p>
                <p>
                  <strong>Developer identities:</strong> {"dev"} / {"bitzzdev"} / {"bitzzzdev"} / {"bitz.dev"}
                </p>
                <p>
                  <strong>Official website:</strong>{" "}
                  <a href="https://bitz.is-a.dev/" target="_blank" rel="noreferrer">
                    https://bitz.is-a.dev/
                  </a>
                </p>

                <h2>1. Definitions</h2>
                <p>For the purposes of this license:</p>
                <ul>
                  <li>
                    <strong>Software:</strong> The original software, source code, binaries,
                    documentation and associated materials distributed under this license.
                  </li>
                  <li>
                    <strong>Licensor:</strong> Dev Borah, also known as Bitupan Borah, operating
                    under the developer identities listed above.
                  </li>
                  <li>
                    <strong>Licensee:</strong> Any individual or legal entity exercising
                    permissions granted under this license.
                  </li>
                  <li>
                    <strong>Modification:</strong> Any alteration, extension, adaptation,
                    translation, or derivative work based on the Software.
                  </li>
                  <li>
                    <strong>Private Use:</strong> Use of the Software solely within a private,
                    internal, non-public context (for example: personal devices, private
                    repositories, internal tooling, or local development — anything not made
                    available to the public).
                  </li>
                  <li>
                    <strong>Public Use / Distribution:</strong> Making the Software, or a
                    modified or derivative version, available to the public in any form,
                    including public repositories, public websites, published packages, or
                    distributed binaries.
                  </li>
                  <li>
                    <strong>Commercial Use:</strong> Any use primarily associated with business
                    operations, commercial advantage, monetary compensation, or revenue-generating
                    activities, including internal business deployment, integration into commercial
                    products or services, SaaS, or selling the Software.
                  </li>
                  <li>
                    <strong>Public Repository:</strong> Any source-code repository (e.g. GitHub,
                    GitLab) that is publicly accessible.
                  </li>
                </ul>

                <h2>2. Private Use Grant (Credit-Free)</h2>
                <p>
                  The Licensor grants individuals a worldwide, non-exclusive, royalty-free
                  permission to:
                </p>
                <ul>
                  <li>Use and execute the Software for Private Use.</li>
                  <li>Study and inspect its source code.</li>
                  <li>Modify and customize the Software.</li>
                  <li>Create derivative works for Private Use.</li>
                  <li>Use the Software for personal, educational, and research purposes.</li>
                </ul>
                <p>
                  These permissions apply exclusively to Private Use. For Private Use:
                </p>
                <ul>
                  <li>No attribution or credit is required.</li>
                  <li>Contribution is appreciated but not required.</li>
                  <li>You may keep modifications private and are not obligated to share them.</li>
                </ul>

                <h2>3. Public Distribution &amp; Forking (Credit Required)</h2>
                <p>
                  If you publicly distribute, publish, fork, or make available the Software or a
                  modified version, you must:
                </p>
                <ul>
                  <li>Preserve the original copyright and license notices.</li>
                  <li>Include a copy of this license with every public distribution.</li>
                  <li>Clearly document significant modifications and their authors.</li>
                  <li>Not misrepresent original authorship or claim ownership of the original Software.</li>
                  <li>
                    Appropriately credit the original project in accompanying documentation or a
                    visible, easy-to-find location (such as a README, NOTICE file, or distribution
                    documentation).
                  </li>
                </ul>
                <p>
                  Required public attribution:
                </p>
                <p>
                  Originally developed by Dev Borah (bitz.dev).<br />
                  Official website: <a href="https://bitz.is-a.dev/" target="_blank" rel="noreferrer">https://bitz.is-a.dev/</a>
                </p>
                <p>
                  Attribution in a graphical user interface, application splash screen, or runtime
                  output is not required.
                </p>

                <h2>4. Public Repository Requirement</h2>
                <p>
                  If the Software, or a modified or derivative version, is used in a publicly
                  accessible repository, the repository must include a visible, easy-to-find
                  contribution credit in its README (or equivalent documentation), for example:
                </p>
                <p>
                  Originally developed by Dev Borah (bitz.dev).<br />
                  Official website: <a href="https://bitz.is-a.dev/" target="_blank" rel="noreferrer">https://bitz.is-a.dev/</a>
                </p>
                <p>
                  This credit applies to any public repository that incorporates, forks, or
                  depends on the Software, regardless of whether the use is commercial or
                  non-commercial.
                </p>

                <h2>5. Commercial Use (Paid License Required)</h2>
                <p>
                  Commercial Use is strictly prohibited without a separate paid commercial license
                  obtained from the Licensor.
                </p>
                <p>
                  Commercial Use includes, without limitation:
                </p>
                <ul>
                  <li>Use within commercial organizations or business operations.</li>
                  <li>Internal business deployment, including employee or enterprise usage.</li>
                  <li>Integration into commercial applications or products.</li>
                  <li>Incorporation into paid services or SaaS platforms.</li>
                  <li>Use in revenue-generating infrastructure or services.</li>
                  <li>Selling, sublicensing, or commercially distributing the Software or modified versions.</li>
                  <li>Providing paid functionality or services that depend on the Software.</li>
                </ul>
                <p>
                  A commercial license must be obtained before commencing Commercial Use.
                  Commercial licensing is subject to separate pricing, duration, usage limits,
                  deployment rights, and contractual conditions. Possession of a free private
                  license does not grant commercial rights.
                </p>

                <h2>6. Restrictions</h2>
                <p>
                  Without separate written authorization, Licensees may not:
                </p>
                <ul>
                  <li>Exercise Commercial Use rights.</li>
                  <li>Remove or misrepresent original copyright notices.</li>
                  <li>Claim ownership of the original Software.</li>
                  <li>Distribute the original Software commercially.</li>
                  <li>Circumvent the commercial licensing requirements.</li>
                  <li>
                    Imply sponsorship, endorsement, or affiliation with the Licensor.
                  </li>
                </ul>
                <p>
                  Nothing in this section restricts permitted Private Use or the credited Public
                  Distribution described above.
                </p>

                <h2>7. Intellectual Property and Ownership</h2>
                <p>
                  The Licensor retains ownership of the original Software and associated
                  intellectual property rights. This license does not transfer ownership of the
                  original Software to any Licensee. Third-party contributions and modifications
                  remain subject to their respective ownership rights; however, any distribution
                  containing the original Software remains subject to the applicable requirements
                  of this license.
                </p>

                <h2>8. Third-Party Components</h2>
                <p>
                  Third-party libraries, dependencies, assets, fonts, frameworks, and other
                  incorporated materials may be governed by separate licenses. Their respective
                  licenses take precedence over this license with respect to those third-party
                  materials. This license does not claim ownership of third-party intellectual
                  property.
                </p>

                <h2>9. Termination</h2>
                <p>
                  Permissions granted under this license automatically terminate upon a material
                  violation of its terms, subject to applicable law. Upon termination, the
                  Licensee must cease activities that are no longer authorized. Permissions may be
                  reinstated through written authorization from the Licensor.
                </p>

                <h2>10. Disclaimer of Warranty</h2>
                <p>
                  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
                  IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS
                  FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                </p>
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, THE LICENSOR SHALL NOT BE
                  LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER LIABILITY ARISING FROM THE SOFTWARE OR
                  ITS USE.
                </p>

                <h2>11. Commercial Licensing and Permissions</h2>
                <p>
                  For commercial licensing, extended permissions, partnerships, or licensing
                  inquiries:
                </p>
                <p>
                  <strong>Licensor:</strong> Dev Borah (bitz.dev)<br />
                  <strong>Website:</strong>{" "}
                  <a href="https://bitz.is-a.dev/" target="_blank" rel="noreferrer">
                    https://bitz.is-a.dev/
                  </a>
                </p>
                <p>
                  Commercial permissions must be explicitly granted by the Licensor in writing.
                </p>

                <hr />
                <p>
                  DPPL-1.0<br />
                  Copyright (c) 2026 Dev Borah. All rights reserved.
                </p>
              </div>
            </article>

            <p className="am-section-link" style={{ textAlign: "center", marginBottom: "var(--side-pad)" }}>
              <Link href="/">Return to homepage &rarr;</Link>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
