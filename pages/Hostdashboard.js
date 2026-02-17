import HostSidebarNav from "../components/HostSidebarNav";
import { Button, Card, CardBody, Chip, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React from "react";

export default function Hostdashboard() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <div>
      <HostSidebarNav />
      </div>
      <div className="min-w-0 space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-2">
      <span className="text-sm text-[var(--color-text)]/80">Earnings (30d)</span>
      <h3 className="text-2xl font-semibold text-[var(--color-text)]">$2,840</h3>
      <Chip className="w-fit rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]">+12%</Chip>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-2">
      <span className="text-sm text-[var(--color-text)]/80">Occupancy</span>
      <Progress value={78} classNames={{ indicator: 'bg-[var(--color-primary)]', track: 'bg-[var(--color-border)]' }} />
      <span className="text-sm text-[var(--color-text)]/80">78% avg</span>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-2">
      <span className="text-sm text-[var(--color-text)]/80">New reviews</span>
      <h3 className="text-2xl font-semibold text-[var(--color-text)]">6</h3>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">View</Button>
      </CardBody>
      </Card>
      </div>

      {/* Recent bookings */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5">
      <h3 className="text-lg font-semibold text-[var(--color-text)] mb-3">Recent bookings</h3>
      <Table aria-label="Recent bookings" className="bg-[var(--color-surface)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">GUEST</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PROPERTY</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATES</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TOTAL</TableColumn>
      </TableHeader>
      <TableBody>
      <TableRow key="1">
      <TableCell className="text-[var(--color-text)]">Alex P.</TableCell>
      <TableCell className="text-[var(--color-text)]">Scandi Minimal Home</TableCell>
      <TableCell className="text-[var(--color-text)]">Aug 2–5</TableCell>
      <TableCell className="text-[var(--color-text)]">$540</TableCell>
      </TableRow>
      <TableRow key="2">
      <TableCell className="text-[var(--color-text)]">Jamie L.</TableCell>
      <TableCell className="text-[var(--color-text)]">Urban Penthouse</TableCell>
      <TableCell className="text-[var(--color-text)]">Aug 10–12</TableCell>
      <TableCell className="text-[var(--color-text)]">$410</TableCell>
      </TableRow>
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>

      </div>
    </div>
  );
}
