import { formatDate } from "@/lib/format-date";
import type { Project } from "@/lib/projects";

export function ProjectEntry({ project }: { project: Project }) {
  const { title, summary, highlights, stack, status, year, updatedAt, homepage, source } =
    project;

  return (
    <li className="max-w-[760px] border-b-2 border-ink py-8 last:border-b-0">
      <p className="mb-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-muted tabular-nums">
        {status && <span className="font-bold text-accent">{status}</span>}
        <span>Started {year}</span>
        {updatedAt && (
          <span>
            Updated <time dateTime={updatedAt}>{formatDate(updatedAt)}</time>
          </span>
        )}
      </p>

      <h3 className="text-2xl leading-tight font-extrabold tracking-tight md:text-[28px]">
        {title}
      </h3>
      {summary && <p className="mt-2">{summary}</p>}

      {highlights.length > 0 && (
        <ul className="mt-3 ml-[1.2em] list-disc space-y-1.5">
          {highlights.map((highlight) => (
            <li key={highlight} className="pl-1">
              {highlight}
            </li>
          ))}
        </ul>
      )}

      {stack.length > 0 && (
        <ul aria-label="Built with" className="mt-4 flex flex-wrap gap-2">
          {stack.map((tool) => (
            <li
              key={tool}
              className="rounded border border-line px-2.5 py-0.5 text-sm font-medium"
            >
              {tool}
            </li>
          ))}
        </ul>
      )}

      {(homepage || source) && (
        <p className="mt-3 flex gap-5 font-semibold">
          {homepage && (
            <a className="link py-2" href={homepage}>
              Visit {title}
            </a>
          )}
          {source && (
            <a className="link py-2" href={source}>
              {title} source code
            </a>
          )}
        </p>
      )}
    </li>
  );
}
