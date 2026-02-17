import HostSidebarNav from "../components/HostSidebarNav";
import { Button, Card, CardBody, Chip, Pagination, Progress, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Hostpayments() {
    const [tab, setTab] = useState('all');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <div>
      <HostSidebarNav />
      </div>
      <div className="min-w-0 space-y-6">
      {/* Earnings summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-2">
      <span className="text-sm text-[var(--color-text)]/80">Earnings (month)</span>
      <h3 className="text-2xl font-semibold text-[var(--color-text)]">$3,420</h3>
      <Chip className="w-fit rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]">+8%</Chip>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-2">
      <span className="text-sm text-[var(--color-text)]/80">Upcoming payout</span>
      <h3 className="text-2xl font-semibold text-[var(--color-text)]">$1,120</h3>
      <Progress value={45} classNames={{ indicator: 'bg-[var(--color-primary)]', track: 'bg-[var(--color-border)]' }} />
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-2">
      <span className="text-sm text-[var(--color-text)]/80">Pending payments</span>
      <h3 className="text-2xl font-semibold text-[var(--color-text)]">2</h3>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">View</Button>
      </CardBody>
      </Card>
      </div>

      {/* Payments table */}
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5">
      <Tabs classNames={{ tabList: 'bg-[var(--color-background)]/50 rounded-xl p-1', cursor: 'bg-[var(--color-primary)] rounded-lg', tab: 'rounded-lg text-[var(--color-text)]' }}>
      <Tab key="all" title="All" />
      <Tab key="paid" title="Paid" />
      <Tab key="pending" title="Pending" />
      </Tabs>
      <Table aria-label="Payments" className="bg-[var(--color-surface)] mt-4">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">BOOKING</TableColumn>
      <TableColumn className="text-[var(--color-text)]">AMOUNT</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      </TableHeader>
      <TableBody>
      <TableRow key="1">
      <TableCell className="text-[var(--color-text)]">2025-07-01</TableCell>
      <TableCell className="text-[var(--color-text)]">#BK-2342</TableCell>
      <TableCell className="text-[var(--color-text)]">$320</TableCell>
      <TableCell><Chip className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">Paid</Chip></TableCell>
      </TableRow>
      <TableRow key="2">
      <TableCell className="text-[var(--color-text)]">2025-06-27</TableCell>
      <TableCell className="text-[var(--color-text)]">#BK-2318</TableCell>
      <TableCell className="text-[var(--color-text)]">$410</TableCell>
      <TableCell><Chip className="rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Pending</Chip></TableCell>
      </TableRow>
      </TableBody>
      </Table>
      <div className="flex justify-center mt-4">
      <Pagination page={1} total={6} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}
