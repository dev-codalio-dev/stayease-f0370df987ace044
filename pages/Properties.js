import PropertyCard from "../components/PropertyCard";
import { Chip, Pagination, Select, SelectItem, Skeleton } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Properties() {
    const [category, setCategory] = useState('all');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const items = useMemo(()=>[
      { id: 201, title: 'Scandi Minimal Home', imageUrl: 'https://pixabay.com/get/gbf87346d5094e73e9bb539a02cd3a74aa1e795b171c88546f41a2b000930a44b7adf4f3c29bd1831adf783205d02fe9f_640.jpg', price: 160, rating: 4.8, location: 'Oslo' },
      { id: 202, title: 'Modern Interior Flat', imageUrl: 'https://pixabay.com/get/gab234ee57cac2cea8fd22538c053251428f68161eda9b711274c2a8eaf0b90afc861d7d1ceaf227bc92e82d35f95d3200722891743c9977200370013911c60ad_640.jpg', price: 140, rating: 4.7, location: 'Copenhagen' },
      { id: 203, title: 'Warm Wood Retreat', imageUrl: 'https://pixabay.com/get/g1cfc047b1724b6d413d6202a6f23aa3a45a9a0a72adc6cd75c8765c9c17256518374c29f9371a7436688231916fed3cf1f10a8d38c92f13dbc0385c58a5dd347_640.jpg', price: 190, rating: 4.9, location: 'Stockholm' },
      { id: 204, title: 'Clean Lines Condo', imageUrl: 'https://pixabay.com/get/gb39577d1d60d7f763ccf797fafad23a1cc7bfc405069172edff98aab8b21d97ad814dff2f11e7b14ee2ad7e779e91ff275dd630f99372921894fc90a0824541b_640.jpg', price: 150, rating: 4.6, location: 'Berlin' }
    ], []);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-2 flex-wrap">
      <h1 className="text-xl font-semibold text-[var(--color-text)]">Browse properties</h1>
      <Chip className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">All</Chip>
      </div>
      <Select label="Category" labelPlacement="outside-left" selectedKeys={[category]} onSelectionChange={(keys)=>setCategory(Array.from(keys)[0]||'all')} classNames={{ trigger: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl h-10', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="beach">Beach</SelectItem>
      <SelectItem key="city">City</SelectItem>
      <SelectItem key="mountain">Mountain</SelectItem>
      </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {loading
      ? Array.from({length:8}).map((_,i)=> (
      <div key={i} className="rounded-2xl overflow-hidden border border-[var(--color-border)]">
      <Skeleton className="h-48 w-full" />
      <div className="p-4 space-y-2">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/3" />
      </div>
      </div>
      ))
      : items.map((p)=> (<PropertyCard key={p.id} {...p} />))}
      </div>

      <div className="flex justify-center mt-6">
      <Pagination page={page} total={10} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}
