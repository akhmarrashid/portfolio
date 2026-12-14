import { cacheLife } from "next/cache";
import { fallbackProjects } from "./fallback-projects";

export type Project = {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  status: string;
  year: number;
  updatedAt: string | null;
  homepage: string | null;
  source: string | null;
};

// The parts of GitHub's answer that the site uses.
type Repo = {
  name: string;
  description: string | null;
  homepageUrl: string | null;
  url: string;
  isPrivate: boolean;
  createdAt: string;
  pushedAt: string;
  repositoryTopics: { nodes: { topic: { name: string } }[] };
  portfolio: { text?: string | null } | null;
  defaultBranchRef: {
    target: {
      history?: { nodes: { committedDate: string; messageHeadline: string }[] };
    };
  } | null;
};

const TAG = "portfolio";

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

// Runs on the server only, so the token never reaches the browser.
// The result is cached and refreshed at most once a minute.
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("minutes");

  try {
    return await fetchProjects();
  } catch (error) {
    // Caught here so a GitHub outage shows the saved list instead of breaking the page.
    console.warn("Project sync failed, showing the saved list:", error);
    return fallbackProjects;
  }
}

async function fetchProjects(): Promise<Project[]> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not set");

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: QUERY }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

  const body = await response.json();
  if (body.errors) throw new Error(body.errors[0].message);

  const repos: Repo[] = body.data.viewer.repositories.nodes;
  return repos
    .filter((repo) => topicsOf(repo).includes(TAG))
    .map((repo) => ({ project: toProject(repo), order: orderOf(repo) }))
    .sort(
      (a, b) =>
        a.order - b.order ||
        (b.project.updatedAt ?? "").localeCompare(a.project.updatedAt ?? ""),
    )
    .map(({ project }) => project);
}

function toProject(repo: Repo): Project {
  const extra = readExtra(repo);
  const stack = textList(extra.stack);
  return {
    id: repo.name,
    title: text(extra.title) ?? titleFromName(repo.name),
    summary: text(extra.summary) ?? repo.description ?? "",
    highlights: textList(extra.highlights),
    stack: stack.length
      ? stack
      : topicsOf(repo).filter((topic) => topic !== TAG).slice(0, 4),
    status: text(extra.status) ?? "",
    year:
      typeof extra.year === "number"
        ? extra.year
        : new Date(repo.createdAt).getFullYear(),
    updatedAt: lastWorkedOn(repo),
    homepage: repo.homepageUrl || null,
    source: repo.isPrivate ? null : repo.url,
  };
}

// portfolio.json is written by hand, so nothing in it is trusted until checked.
function readExtra(repo: Repo): Record<string, unknown> {
  try {
    const data: unknown = JSON.parse(repo.portfolio?.text ?? "{}");
    return data && typeof data === "object"
      ? (data as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

function orderOf(repo: Repo): number {
  const { order } = readExtra(repo);
  return typeof order === "number" ? order : 999;
}

function topicsOf(repo: Repo): string[] {
  return repo.repositoryTopics.nodes.map((node) => node.topic.name);
}

// Skips commits that only edit portfolio.json, so updating a write-up
// doesn't make an old project look active.
function lastWorkedOn(repo: Repo): string {
  const commits = repo.defaultBranchRef?.target.history?.nodes ?? [];
  const real = commits.find((c) => !/portfolio\.json/i.test(c.messageHeadline));
  return real?.committedDate ?? repo.pushedAt;
}

function text(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function textList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item) => typeof item === "string").slice(0, 4)
    : [];
}

function titleFromName(name: string): string {
  return name
    .split(/[-_]/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}
