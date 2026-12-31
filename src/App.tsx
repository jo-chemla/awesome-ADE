import { parseAsStringLiteral, useQueryState } from "nuqs"
import dailyStats from "../stats/daily.json"
import { DataTable } from "@/components/data-table"
import { GitHubLink } from "@/components/github-link"
import { SandboxFreeTiers } from "@/components/sandbox-free-tiers"
import { ThemeToggle } from "@/components/theme-toggle"
import { columns } from "@/components/columns"
import { STATIC_TOOLS } from "@/lib/load-tools"
import type { Tool } from "@/lib/types"

// A fork can point the links at its own repo — see .env.example.
const REPO_URL =
  (import.meta.env.VITE_REPO_URL as string | undefined) ?? "https://github.com/jo-chemla/awesome-ADE"

function formatUpdatedLabel(pushedAt: string): string {
  if (!pushedAt) return "—"
  const days = Math.floor((Date.now() - new Date(pushedAt).getTime()) / 86_400_000)
  if (days <= 0) return "today"
  if (days === 1) return "yesterday"
  if (days < 30) return `${days}d ago`
  return new Date(pushedAt).toISOString().slice(0, 10)
}

const statsByKey = new Map(dailyStats.tools.map((row) => [row.key, row]))

const data: Tool[] = STATIC_TOOLS.map((tool) => {
  const stats = statsByKey.get(tool.key)
  return {
    ...tool,
    pf: tool.platform,
    stars: stats?.stars ?? null,
    c20: stats?.c20 ?? null,
    c100: stats?.c100 ?? null,
    pushedAt: stats?.pushedAt || null,
    updatedLabel: stats
      ? formatUpdatedLabel(stats.pushedAt)
      : tool.github
        ? "—" // Added since the last daily run.
        : (tool.updatedLabel ?? "no public repo"),
  }
})

const PAGES = ["tools", "sandboxes"] as const
const PAGE_LABELS: Record<(typeof PAGES)[number], string> = {
  tools: "ADE comparison",
  sandboxes: "Free sandbox tiers",
}

export default function App() {
  // The site is one static file, so the second page is a query parameter.
  const [page, setPage] = useQueryState(
    "page",
    parseAsStringLiteral(PAGES).withDefault("tools"),
  )

  return (
    <div className="mx-auto max-w-[2000px] space-y-4 p-6">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-lg font-bold sm:text-xl">
            {page === "tools"
              ? "Agentic Dev Environments — feature & activity comparison"
              : "Free cloud sandboxes for running an ADE remotely"}
          </h1>
          <div className="flex shrink-0 items-center gap-1">
            <GitHubLink href={REPO_URL} />
            <ThemeToggle />
          </div>
        </div>
        <nav className="mt-2 flex gap-1 text-sm" aria-label="Pages">
          {PAGES.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => void setPage(key)}
              aria-current={page === key ? "page" : undefined}
              className={
                page === key
                  ? "rounded-md bg-secondary px-2.5 py-1 font-medium text-secondary-foreground"
                  : "rounded-md px-2.5 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              }
            >
              {PAGE_LABELS[key]}
            </button>
          ))}
        </nav>
        {page === "tools" && (
        <p className="mt-1 max-w-[75ch] text-sm text-muted-foreground">
          Stars and contributor counts are refreshed daily from the GitHub API
          <span className="hidden sm:inline">
            {" "}
            (contributor count = lifetime
            commits &ge;20, with &ge;100 shown as a secondary tag, bot/automation
            accounts included since they reflect real commit history). Feature
            and platform columns come from each project's own docs/site,
            committed as data in this repo
          </span>
          .
          {" "}
          <a
            className="text-blue-600 hover:underline dark:text-blue-400"
            href={`${REPO_URL}/tree/main/content/tools`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Contribute or correct an entry →
          </a>
        </p>
        )}
      </div>

      {page === "tools" ? <DataTable columns={columns} data={data} /> : <SandboxFreeTiers />}
    </div>
  )
}
