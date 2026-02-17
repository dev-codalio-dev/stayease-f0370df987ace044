import HostSidebarNav from "../components/HostSidebarNav";
import { Button, Card, CardBody, Chip, Pagination, Select, SelectItem, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Hostbookings() {
    const [property, setProperty] = useState('all');
    const [tab, setTab] = useState('upcoming');
    const rows = [
      { id: 1, guest: 'Alex P.', property: 'Scandi Minimal Home', dates: 'Aug 2–5', total: 540, status: 'Upcoming' },
      { id: 2, guest: 'Jamie L.', property: 'Urban Penthouse', dates: 'Aug 10–12', total: 410, status: 'Upcoming' }
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <div>
      <HostSidebarNav />
      </div>
      <div className="min-w-0 space-y-6">
      <div className="flex items-center justify-between gap-3">
      <h1 className="text-xl font-semibold text-[var(--color-text)]">Manage bookings</h1>
      <Select label="Property" labelPlacement="outside-left" selectedKeys={[property]} onSelectionChange={(keys)=>setProperty(Array.from(keys)[0]||'all')} classNames={{ trigger: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl h-10', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="p1">Scandi Minimal Home</SelectItem>
      <SelectItem key="p2">Urban Penthouse</SelectItem>
      </Select>
      </div>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5">
      <Tabs classNames={{ tabList: 'bg-[var(--color-background)]/50 rounded-xl p-1', cursor: 'bg-[var(--color-primary)] rounded-lg', tab: 'rounded-lg text-[var(--color-text)]' }} selectedKey={tab} onSelectionChange={setTab}>
      <Tab key="upcoming" title="Upcoming" />
      <Tab key="completed" title="Completed" />
      <Tab key="canceled" title="Canceled" />
      </Tabs>
      <Table aria-label="Host bookings" className="bg-[var(--color-surface)] mt-4">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">GUEST</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PROPERTY</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DATES</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TOTAL</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTION</TableColumn>
      </TableHeader>
      <TableBody>
      {rows.map((r)=> (
      <TableRow key={r.id}>
      <TableCell className="text-[var(--color-text)]">{r.guest}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.property}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.dates}</TableCell>
      <TableCell className="text-[var(--color-text)]">${r.total}</TableCell>
      <TableCell><Chip className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">{r.status}</Chip></TableCell>
      <TableCell><Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">View</Button></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex justify-center mt-4">
      <Pagination page={1} total={5} className="text-[var(--color-text)]" />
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
