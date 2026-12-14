import snapshot from "./bitzzzdev.json";

const GITHUB_USERNAME = "bitzzzdev";

const GRAPHQL_QUERY = `
query ContributionGraph($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
          }
        }
      }
    }
  }
}
`;

interface ContributionDay {
  date: string;
  contributionCount: number;
}

const dayMs = 86400000;

function weekly(days: ContributionDay[], archived: boolean) {
  const data = [];
  // Keep the newest week complete, leaving the partial bucket at the start.
  for (let end = days.length; end > 0; end -= 7) {
    const week = days.slice(Math.max(0, end - 7), end);
    data.push({
      startDate: week[0].date,
      date: week[week.length - 1].date,
      value: week.reduce((sum, day) => sum + day.contributionCount, 0),
    });
  }
  return { data: data.reverse(), archived };
}

export async function getContributionGraphData() {
  const token =
    process.env.GITHUB_CONTRIBUTIONS_TOKEN || process.env.GITHUB_TOKEN;
  if (token) {
    const today = new Date().toISOString().slice(0, 10);
    const start = Date.parse(today) - 364 * dayMs;
    const from = new Date(start).toISOString();
    const to = today + "T23:59:59Z";
    try {
      const res = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          query: GRAPHQL_QUERY,
          variables: { login: GITHUB_USERNAME, from, to },
        }),
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error();
      const json = await res.json();
      const calendar =
        json.data.user.contributionsCollection.contributionCalendar;
      const days: ContributionDay[] = calendar.weeks.flatMap(
        (week: { contributionDays: ContributionDay[] }) =>
          week.contributionDays,
      );
      if (
        !json.errors?.length &&
        days.length === 365 &&
        days.every(
          (day, i) =>
            Date.parse(day.date) === start + i * dayMs &&
            Number.isSafeInteger(day.contributionCount) &&
            day.contributionCount >= 0,
        )
      )
        return weekly(days, false);
    } catch {
      // Keep the verified public snapshot available during API outages.
    }
  }
  return weekly(
    Object.entries(snapshot).map(([date, contributionCount]) => ({
      date,
      contributionCount,
    })),
    true,
  );
}
