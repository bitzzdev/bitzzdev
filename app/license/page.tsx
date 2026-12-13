import { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Dev Personal & Commercial License (DPCL-1.0) | bitz.dev",
  description:
    "Dev Personal & Commercial License version 1.0. Personal and non-commercial use granted royalty-free; commercial use requires a separate license from Dev Borah (bitz.dev).",
  alternates: {
    canonical: "https://bitz.is-a.dev/license",
  },
  openGraph: {
    type: "website",
    url: "https://bitz.is-a.dev/license",
    siteName: "Bitz: Dev Borah",
    title: "Dev Personal & Commercial License (DPCL-1.0)",
    description:
      "DPCL-1.0 grants individuals worldwide, non-exclusive, royalty-free permission for personal and non-commercial use. Commercial Use requires a separate written commercial license.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Personal & Commercial License (DPCL-1.0)",
    description:
      "DPCL-1.0 grants individuals worldwide, non-exclusive, royalty-free permission for personal and non-commercial use. Commercial Use requires a separate written commercial license.",
  },
};

export default function LicensePage() {
  return (
    <>
      <div className="rails" aria-hidden="true" />
      <SiteHeader base="/" />

      <main>
        <section className="am-section license-page" aria-labelledby="license-heading">
          <div className="am-inner" style={{ paddingBottom: "var(--side-pad)" }}>
            <article className="writing-article" style={{ paddingBottom: "var(--side-pad)" }}>
              <header className="writing-header">
                <span className="writing-category">/LICENSE</span>
                <h1 className="writing-title" id="license-heading">
                  Dev Personal &amp; Commercial License
                </h1>
                <p className="writing-desc">
                  Version 1.0 &middot; Effective date: December 7, 2026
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
                <p>
                  For the purposes of this license:
                </p>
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
                    <strong>Commercial Use:</strong> Any use primarily associated with business
                    operations, commercial advantage, monetary compensation, or revenue-generating
                    activities.
                  </li>
                </ul>

                <h2>2. Personal and Non-Commercial Grant</h2>
                <p>
                  The Licensor grants individuals a worldwide, non-exclusive, royalty-free
                  permission to:
                </p>
                <ul>
                  <li>Use and execute the Software.</li>
                  <li>Study and inspect its source code.</li>
                  <li>Modify and customize the Software.</li>
                  <li>Create derivative works.</li>
                  <li>Use the Software for personal projects.</li>
                  <li>
                    Use the Software for educational and research purposes.
                  </li>
                  <li>Share original or modified versions free of charge.</li>
                </ul>
                <p>
                  These permissions apply exclusively to non-commercial purposes and remain
                  subject to all conditions of this license.
                </p>

                <h2>3. Modification and Redistribution</h2>
                <p>
                  Modification and non-commercial redistribution are permitted.
                </p>
                <p>
                  Licensees may publish, distribute, fork, adapt, and maintain modified versions,
                  provided that:
                </p>
                <ol>
                  <li>The original copyright and license notices are preserved.</li>
                  <li>A copy of DPCL-1.0 accompanies every redistribution.</li>
                  <li>Modified versions clearly document significant modifications.</li>
                  <li>Original authorship is not misrepresented.</li>
                  <li>The original project is appropriately credited in accompanying documentation.</li>
                  <li>
                    Redistribution does not remove or circumvent the commercial licensing
                    restrictions.
                  </li>
                </ol>
                <p>
                  Modified versions may be distributed under additional terms for independently
                  created contributions, but those terms must not remove or weaken the obligations
                  applying to the original Software.
                </p>

                <h2>4. Mandatory Attribution</h2>
                <p>
                  Every public redistribution of the original Software or a modified version must
                  include appropriate attribution in its accompanying documentation.
                </p>
                <p><strong>Required attribution:</strong></p>
                <p>
                  Originally developed by Dev Borah (bitz.dev).
                </p>
                <p>
                  Official website: <a href="https://bitz.is-a.dev/" target="_blank" rel="noreferrer">
                    https://bitz.is-a.dev/
                  </a>
                </p>
                <p><strong>Attribution requirements:</strong></p>
                <ul>
                  <li>Preserve the original copyright notice.</li>
                  <li>
                    Include the original author and project attribution in the README or equivalent
                    documentation.
                  </li>
                  <li>Include the applicable DPCL-1.0 license text.</li>
                  <li>
                    Identify significant modifications and their authors where applicable.
                  </li>
                  <li>Do not claim original authorship of the underlying Software.</li>
                </ul>
                <p>
                  Attribution in the graphical user interface, application splash screen, or
                  runtime output is not required.
                </p>

                <h2>5. Commercial Licensing</h2>
                <p>
                  Commercial Use is strictly prohibited without a separate commercial license
                  obtained from the Licensor.
                </p>
                <p>
                  Commercial Use includes, without limitation:
                </p>
                <ul>
                  <li>Use within commercial organizations or business operations.</li>
                  <li>
                    Internal business deployment, including employee or enterprise usage.
                  </li>
                  <li>
                    Integration into commercial applications or products.
                  </li>
                  <li>
                    Incorporation into paid services or SaaS platforms.
                  </li>
                  <li>
                    Use in revenue-generating infrastructure or services.
                  </li>
                  <li>
                    Selling, sublicensing, or commercially distributing the Software or modified
                    versions.
                  </li>
                  <li>
                    Providing paid functionality or services that depend on the Software.
                  </li>
                </ul>
                <p>
                  A commercial license must be obtained before commencing Commercial Use.
                </p>
                <p>
                  Commercial licensing may be subject to separate pricing, duration, usage limits,
                  deployment rights, redistribution permissions, and contractual conditions.
                </p>
                <p>
                  Possession of a free personal license does not grant commercial rights.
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
                  Nothing in this section restricts permitted non-commercial modification and
                  redistribution.
                </p>

                <h2>7. Intellectual Property and Ownership</h2>
                <p>
                  The Licensor retains ownership of the original Software and associated
                  intellectual property rights.
                </p>
                <p>
                  This license does not transfer ownership of the original Software to any
                  Licensee.
                </p>
                <p>
                  Third-party contributions and modifications remain subject to their respective
                  ownership rights. However, any distribution containing the original Software
                  remains subject to the applicable requirements of this license.
                </p>

                <h2>8. Third-Party Components</h2>
                <p>
                  Third-party libraries, dependencies, assets, fonts, frameworks, and other
                  incorporated materials may be governed by separate licenses.
                </p>
                <p>
                  Their respective licenses take precedence over this license with respect to
                  those third-party materials.
                </p>
                <p>
                  This license does not claim ownership of third-party intellectual property.
                </p>

                <h2>9. Termination</h2>
                <p>
                  Permissions granted under this license automatically terminate upon a material
                  violation of its terms, subject to applicable law.
                </p>
                <p>
                  Upon termination, the Licensee must cease activities that are no longer
                  authorized.
                </p>
                <p>
                  Permissions may be reinstated through written authorization from the Licensor.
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
                  DPCL-1.0<br />
                  Copyright (c) 2026 Dev Borah. All rights reserved.
                </p>
              </div>
            </article>
          </div>
        </section>

        <p className="am-section-link" style={{ textAlign: "center", marginBottom: "4rem" }}>
          <Link href="/">Return to homepage &rarr;</Link>
        </p>
      </main>

      <SiteFooter />
    </>
  );
}
