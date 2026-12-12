// Lists the repos tagged with the "portfolio" topic, for the Work section.
// Needs GITHUB_TOKEN: a fine-grained token with read-only Metadata and Contents.
// Vercel's edge cache keeps the answer for an hour, so GitHub is asked at most once an hour.

const QUERY = `{
  viewer {
    repositories(first: 100, ownerAffiliations: OWNER, orderBy: {field: PUSHED_AT, direction: DESC}) {
      nodes {
        name
        description
        homepageUrl
        url
        isPrivate
        createdAt
        pushedAt
        repositoryTopics(first: 20) { nodes { topic { name } } }
        portfolio: object(expression: "HEAD:portfolio.json") { ... on Blob { text } }
        defaultBranchRef { target { ... on Commit { history(first: 15) { nodes { committedDate messageHeadline } } } } }
      }
    }
  }
}`;

const TAG = "portfolio";

function titleFromName(name) {
  return name
    .split(/[-_]/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

function readExtra(blob) {
  if (!blob || !blob.text) return {};
  try {
    const data = JSON.parse(blob.text);
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

// Last real work on the project: skip commits that only edit portfolio.json,
// so updating the write-up doesn't make an old project look active.
function lastWorkedOn(repo) {
  const ref = repo.defaultBranchRef;
  const commits = (ref && ref.target && ref.target.history && ref.target.history.nodes) || [];
  const real = commits.find((c) => !/portfolio\.json/i.test(c.messageHeadline));
  return real ? real.committedDate : repo.pushedAt;
}

function toProject(repo) {
  const topics = repo.repositoryTopics.nodes.map((n) => n.topic.name);
  const extra = readExtra(repo.portfolio);
  const list = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, 4) : []);
  return {
    title: typeof extra.title === "string" ? extra.title : titleFromName(repo.name),
    summary: typeof extra.summary === "string" ? extra.summary : repo.description || "",
    highlights: list(extra.highlights),
    stack: list(extra.stack).length ? list(extra.stack) : topics.filter((t) => t !== TAG).slice(0, 4),
    status: typeof extra.status === "string" ? extra.status : "",
    year: Number.isInteger(extra.year) ? extra.year : new Date(repo.createdAt).getFullYear(),
    order: Number.isFinite(extra.order) ? extra.order : 999,
    pushedAt: lastWorkedOn(repo),
    homepage: repo.homepageUrl || null,
    source: repo.isPrivate ? null : repo.url,
    _tagged: topics.includes(TAG),
  };
}

module.exports = async function handler(req, res) {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    res.status(500).json({ error: "GITHUB_TOKEN is not set" });
    return;
  }

  try {
    const gh = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-projects",
      },
      body: JSON.stringify({ query: QUERY }),
    });
    const body = await gh.json();
    if (!gh.ok || body.errors) {
      throw new Error(body.message || (body.errors && body.errors[0].message) || `GitHub ${gh.status}`);
    }

    const projects = body.data.viewer.repositories.nodes
      .map(toProject)
      .filter((p) => p._tagged)
      .sort((a, b) => a.order - b.order || b.pushedAt.localeCompare(a.pushedAt))
      .map(({ _tagged, order, ...p }) => p);

    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).json({ checkedAt: new Date().toISOString(), projects });
  } catch (err) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: String(err.message || err) });
  }
};
