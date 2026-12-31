import sandboxes from "../../content/sandboxes.json"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type Kind = "recurring" | "one-time" | "none"
type Provider = (typeof sandboxes.providers)[number]

const GROUPS: { kind: Kind; title: string; blurb: string }[] = [
  {
    kind: "recurring",
    title: "Renews every month",
    blurb: "An allowance that comes back each month, so the machine stays free.",
  },
  {
    kind: "one-time",
    title: "One-time credit",
    blurb: "Free until the credit is spent. The hours assume the machine is running.",
  },
  {
    kind: "none",
    title: "Trial only, or no free tier",
    blurb: "Listed so you do not have to check them yourself.",
  },
]

const linkClass = "text-blue-600 hover:underline dark:text-blue-400"

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className={linkClass} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function ProviderTable({ rows }: { rows: Provider[] }) {
  return (
    <Table className="min-w-[1100px]">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[150px]">Provider</TableHead>
          <TableHead className="w-[230px]">Free offer</TableHead>
          <TableHead className="w-[120px]">Card needed</TableHead>
          <TableHead className="w-[160px]">Machine</TableHead>
          <TableHead className="w-[200px]">How long it lasts</TableHead>
          <TableHead className="w-[220px]">Disk between sessions</TableHead>
          <TableHead>Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((p) => (
          <TableRow key={p.name} className="align-top">
            <TableCell className="font-medium whitespace-normal">
              <ExternalLink href={p.url}>{p.name}</ExternalLink>
              <div className="mt-1 text-xs font-normal">
                <ExternalLink href={p.source}>pricing source</ExternalLink>
              </div>
            </TableCell>
            <TableCell className="whitespace-normal">{p.offer}</TableCell>
            <TableCell className="whitespace-normal">{p.card}</TableCell>
            <TableCell className="whitespace-normal">{p.machine}</TableCell>
            <TableCell className="whitespace-normal">{p.runtime}</TableCell>
            <TableCell className="whitespace-normal">{p.persistence}</TableCell>
            <TableCell className="whitespace-normal">
              {p.notes}
              {"guide" in p && p.guide ? (
                <>
                  {" "}
                  <ExternalLink href={p.guide}>T3 Code setup guide</ExternalLink>
                </>
              ) : null}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function SandboxFreeTiers() {
  const { benchmark, checked, providers } = sandboxes
  return (
    <div className="space-y-6">
      <div className="rounded-md border bg-muted/40 p-3 text-sm">
        For speed, reliability and price per task, see{" "}
        <ExternalLink href={benchmark.url}>{benchmark.name}</ExternalLink>, an independent benchmark
        of these providers (<ExternalLink href={benchmark.repo}>source</ExternalLink>). This page
        covers only what it leaves out: what you can run without paying.
      </div>

      <p className="max-w-[80ch] text-sm text-muted-foreground">
        An agentic development environment can run on a remote machine and be driven from a laptop
        or phone. This table lists what each cloud sandbox provider gives away, read from the
        provider's own pricing page on {checked}. Offers change often; follow the source link before
        relying on a number. Hours are worked out from list prices.
      </p>

      {GROUPS.map((group) => {
        const rows = providers.filter((p) => p.kind === group.kind)
        return (
          <section key={group.kind} className="space-y-2">
            <h2 className="flex items-center gap-2 text-base font-semibold">
              {group.title}
              <Badge variant="secondary">{rows.length}</Badge>
            </h2>
            <p className="text-sm text-muted-foreground">{group.blurb}</p>
            <div className="rounded-md border">
              <ProviderTable rows={rows} />
            </div>
          </section>
        )
      })}
    </div>
  )
}
