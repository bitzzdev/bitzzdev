const GITHUB_USERNAME = "bitzzdev";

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

export async function getContributionGraphData(): Promise<{ date: string; value: number }[]> {
  const now = new Date();
  const from = new Date(now.getFullYear(), 0, 1).toISOString();
  const to = new Date(now.getFullYear(), 11, 31, 23, 59, 59).toISOString();

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "bitz-portfolio",
      },
      body: JSON.stringify({
        query: GRAPHQL_QUERY,
        variables: { login: GITHUB_USERNAME, from, to },
      }),
      // Revalidate every hour
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`GitHub API responded ${res.status}`);
    }

    const json = await res.json();
    const user = json.data?.user;

    if (!user) {
      throw new Error("User not found");
    }

    const days: ContributionDay[] = [];
    for (const week of user.contributionsCollection.contributionCalendar.weeks) {
      for (const day of week.contributionDays) {
        days.push({ date: day.date, contributionCount: day.contributionCount });
      }
    }

    // Sort by date and format for DevGraph
    return days
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((d) => ({ date: d.date, value: d.contributionCount }));
  } catch (err) {
    console.warn("Failed to fetch GitHub contributions, using fallback data:", err);
    // Generate 365 days of fallback data starting from Jan 1 of current year
    const data: { date: string; value: number }[] = [];
    const start = new Date(now.getFullYear(), 0, 1);
    for (let i = 0; i < 365; i++) {
      const d = new Date(start.getTime() + i * 86400000);
      data.push({
        date: d.toISOString().slice(0, 10),
        value: Math.floor(Math.random() * 5),
      });
    }
    return data;
  }
}
