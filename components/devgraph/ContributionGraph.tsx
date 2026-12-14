"use client";

import { useState } from "react";
import DevGraph from "./DevGraph";

interface ContributionGraphProps {
  archived: boolean;
  data: { date: string; value: number }[];
}

export function ContributionGraph({ data, archived }: ContributionGraphProps) {
  const [days, setDays] = useState(365);
  const period = data.slice(-days);
  return (
    <section
      className="am-section"
      id="contribution-graph"
      aria-labelledby="contribution-heading"
    >
      <div className="am-inner" style={{ paddingBottom: 32 }}>
        <div className="am-section-head">
          <span className="am-eyebrow">/ACTIVITY</span>
          <h2 className="am-h2" id="contribution-heading">
            Contribution Graph
          </h2>
          <p className="am-desc">
            {period.reduce((sum, point) => sum + point.value, 0)} contributions by
            @bitzzzdev
            <br />
            {period[0].date} – {data[data.length - 1].date}
            {archived && " · Snapshot"}
          </p>
        </div>
        <div style={{ paddingInline: "var(--text-inset)" }}>
          <DevGraph
            unit="contributions"
            data={data}
            style="Wave"
            variant="HD"
            theme="auto"
            defaultColor="#059669"
            animationMode="Auto"
            ui="Square"
            pickerType="tree"
            rangeDays={days}
            onRangeChange={setDays}
            weeklyForLongRanges
          />
        </div>
      </div>
    </section>
  );
}
