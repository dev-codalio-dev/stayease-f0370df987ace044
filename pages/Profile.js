import { Avatar, Button, Card, CardBody, Chip, Input, Pagination, Progress, Select, SelectItem, Tab, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs, User } from "@heroui/react";
import React, { useState } from "react";

export default function Profile() {
    const [name, setName] = useState('Taylor Swift');
    const [email, setEmail] = useState('taylor@example.com');
    const [country, setCountry] = useState('us');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 flex flex-col md:flex-row items-center md:items-start gap-4">
      <Avatar src="https://i.pravatar.cc/150?img=64" className="w-20 h-20" />
      <div className="flex-1">
      <User name="Taylor Swift" description={<span className='text-[var(--color-text)]/70 text-sm'>Member since 2022</span>} className="text-[var(--color-text)]" />
      <div className="flex items-center gap-2 mt-2">
      <Chip className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">Gold</Chip>
      <span className="text-sm text-[var(--color-text)]/80">1,240 pts</span>
      </div>
      </div>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Edit profile</Button>
      </CardBody>
      </Card>

      <Tabs classNames={{ tabList: 'bg-[var(--color-surface)]/60 rounded-xl p-1', cursor: 'bg-[var(--color-primary)] rounded-lg', tab: 'rounded-lg text-[var(--color-text)]' }}>
      <Tab key="details" title="Details">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input label="Full name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Select label="Country" labelPlacement="outside-top" selectedKeys={[country]} onSelectionChange={(keys)=>setCountry(Array.from(keys)[0]||'us')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="us">United States</SelectItem>
      <SelectItem key="uk">United Kingdom</SelectItem>
      <SelectItem key="ca">Canada</SelectItem>
      </Select>
      <div className="flex items-end justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </Tab>
      <Tab key="preferences" title="Preferences">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-3">
      <p className="text-sm text-[var(--color-text)]/80">Coming soon...</p>
      </CardBody>
      </Card>
      </Tab>
      </Tabs>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5">
      <h3 className="text-lg font-semibold text-[var(--color-text)] mb-3">Loyalty history</h3>
      <Table aria-label="Loyalty transactions" className="bg-[var(--color-surface)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">DATE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">DESCRIPTION</TableColumn>
      <TableColumn className="text-[var(--color-text)]">POINTS</TableColumn>
      </TableHeader>
      <TableBody>
      <TableRow key="1">
      <TableCell className="text-[var(--color-text)]">2025-05-20</TableCell>
      <TableCell className="text-[var(--color-text)]">Stay at Beachfront Bungalow</TableCell>
      <TableCell className="text-[var(--color-text)]">+120</TableCell>
      </TableRow>
      <TableRow key="2">
      <TableCell className="text-[var(--color-text)]">2025-04-02</TableCell>
      <TableCell className="text-[var(--color-text)]">Stay at City Center Flat</TableCell>
      <TableCell className="text-[var(--color-text)]">+90</TableCell>
      </TableRow>
      </TableBody>
      </Table>
      <div className="flex justify-center mt-4">
      <Pagination page={1} total={5} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
