import HostSidebarNav from "../components/HostSidebarNav";
import { Button, Card, CardBody, Chip, Image, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Pagination, Select, SelectItem, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Hostlistings() {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState({ title: '', type: 'Apartment', price: 100, imageUrl: '', description: '' });
    const listings = [
      { id: 1, title: 'Scandi Minimal Home', type: 'House', price: 160, status: 'Active' },
      { id: 2, title: 'Urban Penthouse', type: 'Apartment', price: 240, status: 'Active' }
    ];
    const editListing = (l) => {
      setForm({ title: l.title, type: l.type, price: l.price, imageUrl: '', description: '' });
      setOpen(true);
    };
    const saveListing = () => {
      setOpen(false);
      window.alert('Listing saved');
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
      <div>
      <HostSidebarNav />
      </div>
      <div className="min-w-0 space-y-6">
      <div className="flex items-center justify-between">
      <h1 className="text-xl font-semibold text-[var(--color-text)]">Manage listings</h1>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={()=>setOpen(true)}>Add listing</Button>
      </div>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5">
      <Table aria-label="Listings table" className="bg-[var(--color-surface)]">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">TITLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">TYPE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">PRICE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">STATUS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {listings.map(l => (
      <TableRow key={l.id}>
      <TableCell className="text-[var(--color-text)]">{l.title}</TableCell>
      <TableCell className="text-[var(--color-text)]">{l.type}</TableCell>
      <TableCell className="text-[var(--color-text)]">${l.price}</TableCell>
      <TableCell><Chip className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">{l.status}</Chip></TableCell>
      <TableCell className="flex gap-2">
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={()=>editListing(l)}>Edit</Button>
      <Button size="sm" color="danger" className="rounded-xl">Delete</Button>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      <div className="flex justify-center mt-4">
      <Pagination page={1} total={4} className="text-[var(--color-text)]" />
      </div>
      </CardBody>
      </Card>

      <Modal isOpen={open} onClose={()=>setOpen(false)} classNames={{ base: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl' }}>
      <ModalContent>
      <ModalHeader>Add listing</ModalHeader>
      <ModalBody>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <Input label="Title" labelPlacement="outside-top" value={form.title} onValueChange={(v)=>setForm({...form, title: v})} classNames={{ inputWrapper: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]' }} />
      <Select label="Type" labelPlacement="outside-top" selectedKeys={[form.type]} onSelectionChange={(keys)=>setForm({...form, type: Array.from(keys)[0]||'Apartment'})} classNames={{ trigger: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="Apartment">Apartment</SelectItem>
      <SelectItem key="House">House</SelectItem>
      <SelectItem key="Villa">Villa</SelectItem>
      </Select>
      <Input type="number" label="Price per night" labelPlacement="outside-top" value={String(form.price)} onValueChange={(v)=>setForm({...form, price: Number(v)||0})} classNames={{ inputWrapper: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]' }} />
      <Input label="Image URL" labelPlacement="outside-top" value={form.imageUrl} onValueChange={(v)=>setForm({...form, imageUrl: v})} classNames={{ inputWrapper: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]' }} />
      <div className="md:col-span-2">
      <Textarea label="Description" labelPlacement="outside-top" value={form.description} onValueChange={(v)=>setForm({...form, description: v})} classNames={{ inputWrapper: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]' }} />
      </div>
      {form.imageUrl && (
      <div className="md:col-span-2">
      <Image removeWrapper src={form.imageUrl} alt="Preview" className="w-full h-40 object-cover rounded-xl" />
      </div>
      )}
      </div>
      </ModalBody>
      <ModalFooter>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={()=>setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={saveListing}>Save</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}
