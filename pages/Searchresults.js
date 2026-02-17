import PropertyCard from "../components/PropertyCard";
import SearchFilterSidebar from "../components/SearchFilterSidebar";
import { Chip, Pagination, Select, SelectItem, Skeleton } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Searchresults() {
    const [filters, setFilters] = useState(null);
    const [sort, setSort] = useState('popular');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const results = useMemo(()=>[
      { id: 101, title: 'City View Apartment', imageUrl: 'https://pixabay.com/get/g9288521cf2ca8cb2ebf9605a8e525a3f29a3f3ba831b54abeba68d6e6f785e521d0a453d112f7803b333e800dd11bf353456b07d559a8735b52d08b379431eed_640.jpg', price: 140, rating: 4.7, location: 'Midtown' },
      { id: 102, title: 'Riverside Loft', imageUrl: 'https://pixabay.com/get/ga7fee9a157e4a8f7b398397a82bf200bcbf013073cb7409e7c9b4cd34db53ee98a158eb776cba427eb8a70ab3de77d1de870ccc47b05816889cd26887faab0e9_640.jpg', price: 160, rating: 4.6, location: 'Riverside' },
      { id: 103, title: 'Downtown Studio', imageUrl: 'https://pixabay.com/get/g0976e6b28d69805f381d4b924cd082b0a6ce1ee3ee822aa83044a8504e561ca521e62ff4d180e5e2f0f272881b7703985c92e2b98927317081f62fbd786d570f_640.jpg', price: 110, rating: 4.5, location: 'Downtown' },
      { id: 104, title: 'Skyline Suite', imageUrl: 'https://pixabay.com/get/gf8a70dd4d0720945e38631f4f7753349f6ef426aa3725addc8d07935489c007fe8f28b4e207bd81d653730a2ba7cdfcd720e2b98698e3f07ddd8a33304c7fe1e_640.jpg', price: 230, rating: 4.9, location: 'City Center' },
      { id: 105, title: 'Garden Apartment', imageUrl: 'https://pixabay.com/get/g98ccb86cfd996fc30b15c6c80ab30c22fc0ed1925bff1feddba43233541eff9f5e134b76959b77ff5427d7e66611d748a212967272220c229f29450e45326330_640.jpg', price: 130, rating: 4.6, location: 'Greenwich' },
      { id: 106, title: 'Modern Condo', imageUrl: 'https://pixabay.com/get/gd4b8993b0fb951f16ad69e61fab9db025b6277d8ff0d6717be3f0406462e65e0b852b15f5fa52f385d60ae84c954b5495deb10ac905c8a5ff72a5de14384846e_640.jpg', price: 200, rating: 4.8, location: 'Uptown' }
    ], []);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
      {/* Filters (sidebar) */}
      <div className="hidden lg:block">
      <SearchFilterSidebar onApply={setFilters} onChange={setFilters} onReset={() => setFilters(null)} />
      </div>

      {/* Results */}
      <div className="min-w-0">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
      <div className="flex items-center gap-2 flex-wrap">
      <Chip className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">12 stays</Chip>
      <Chip className="rounded-xl bg-[var(--color-secondary)]/10 text-[var(--color-secondary)]">Free cancellation</Chip>
      </div>
      <Select label="Sort by" labelPlacement="outside-left" selectedKeys={[sort]} onSelectionChange={(keys)=>setSort(Array.from(keys)[0]||'popular')} classNames={{ trigger: 'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl h-10', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="popular">Most popular</SelectItem>
      <SelectItem key="price_low">Price: Low to High</SelectItem>
      <SelectItem key="price_high">Price: High to Low</SelectItem>
      <SelectItem key="rating">Top rated</SelectItem>
      </Select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {loading
      ? Array.from({length:6}).map((_,i)=> (
      <div key={i} className="rounded-2xl overflow-hidden border border-[var(--color-border)]">
      <Skeleton className="h-48 w-full" />
      <div className="p-4 space-y-2">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/3" />
      </div>
      </div>
      ))
      : results.map((r)=> (<PropertyCard key={r.id} {...r} />))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6">
      <Pagination page={page} total={5} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}
