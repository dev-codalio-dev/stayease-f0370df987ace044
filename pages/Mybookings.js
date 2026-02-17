import BookingCard from "../components/BookingCard";
import { Button, Card, CardBody, Chip, Progress, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs } from "@heroui/react";
import React, { useMemo } from "react";

export default function Mybookings() {
  const upcoming = useMemo(
    () => [
      { propertyId: 301, title: 'Ridgeview Cabin', location: 'Banff', dateRange: 'Aug 12–15, 2025', guests: 2, total: 540, status: 'Upcoming' },
      { propertyId: 302, title: 'Sunny Loft', location: 'Barcelona', dateRange: 'Sep 3–6, 2025', guests: 2, total: 480, status: 'Upcoming' }
    ],
    []
  );

  const past = useMemo(
    () => [
      { id: 1, title: 'Beachfront Bungalow', dateRange: 'Jun 1–5, 2024', total: 720 },
      { id: 2, title: 'City Center Flat', dateRange: 'Mar 11–14, 2024', total: 390 }
    ],
    []
  );

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
        <section className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold text-[var(--color-text)]">Your bookings</h1>
            </div>

            <Tabs classNames={{ tabList: 'bg-[var(--color-surface)]/60 rounded-xl p-1', cursor: 'bg-[var(--color-primary)] rounded-lg', tab: 'rounded-lg text-[var(--color-text)]' }}>
              <Tab key="upcoming" title="Upcoming">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {upcoming.map((b) => (
                    <BookingCard key={b.propertyId} {...b} />
                  ))}
                </div>
              </Tab>
              <Tab key="past" title="Past">
                <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
                  <CardBody className="p-4">
                    <Table aria-label="Past bookings" className="bg-[var(--color-surface)]">
                      <TableHeader>
                        <TableColumn className="text-[var(--color-text)]">Property</TableColumn>
                        <TableColumn className="text-[var(--color-text)]">Dates</TableColumn>
                        <TableColumn className="text-[var(--color-text)]">Total</TableColumn>
                        <TableColumn className="text-[var(--color-text)]">Action</TableColumn>
                      </TableHeader>
                      <TableBody>
                        {past.map((p) => (
                          <TableRow key={p.id}>
                            <TableCell className="text-[var(--color-text)]">{p.title}</TableCell>
                            <TableCell className="text-[var(--color-text)]">{p.dateRange}</TableCell>
                            <TableCell className="text-[var(--color-text)]">${p.total}</TableCell>
                            <TableCell>
                              <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Book again</Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardBody>
                </Card>
              </Tab>
            </Tabs>

            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
              <CardBody className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-[var(--color-text)] font-semibold">Loyalty Status</h3>
                    <p className="text-[var(--color-text)]/80 text-sm">Gold • 1,240 pts</p>
                  </div>
                  <Chip className="rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]">+120 this trip</Chip>
                </div>
                <Progress aria-label="Points to next tier" value={62} classNames={{ indicator: 'bg-[var(--color-primary)]', track: 'bg-[var(--color-border)]' }} />
              </CardBody>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
