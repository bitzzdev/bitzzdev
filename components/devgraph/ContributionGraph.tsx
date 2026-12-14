"use client";

import DevGraph from "./DevGraph";

interface ContributionGraphProps {
  data: { date: string; value: number }[];
}

export function ContributionGraph({ data }: ContributionGraphProps) {
  return (
    <section className="am-section" id="contribution-graph" aria-labelledby="contribution-heading">
      <div className="am-inner">
        <div className="am-section-head">
          <span className="am-eyebrow">/ACTIVITY</span>
          <h2 className="am-h2" id="contribution-heading">Contribution Graph</h2>
          <p className="am-desc">Full-year commit activity for @bitzzzdev — green wave animation.</p>
        </div>
        <DevGraph
          data={data}
          style="Wave"
          variant="HD"
          theme="dark"
          color="#059669"
          animationMode="Auto"
          visible={{
            categoryPicker: false,
            stylePicker: false,
            animationModePicker: false,
            animationPicker: false,
            variantPicker: false,
            picker: false,
            plot: true,
            grid: true,
            line: true,
            fill: true,
            series: true,
            numbers: true,
            labels: true,
            legend: false,
            tooltip: true,
            cursor: true,
            artwork: true,
            baseline: true,
            particles: true,
            glow: true,
            empty: true,
            motion: true,
          }}
        />
      </div>
    </section>
  );
}
