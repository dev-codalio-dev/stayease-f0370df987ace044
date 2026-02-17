import { useParams } from "react-router-dom";
import ReviewItem from "../components/ReviewItem";
import { CalendarIcon, MapIcon, StarIcon } from "@heroicons/react/24/outline";
import { Accordion, AccordionItem, Button, Card, CardBody, Chip, DateRangePicker, Divider, Image, Pagination, Select, SelectItem, Textarea, User } from "@heroui/react";
import React, { useState } from "react";

export default function Propertydetail() {
  const [dates, setDates] = useState({ start: null, end: null });
  const [guests, setGuests] = useState(2);
  const gallery = [
    'https://pixabay.com/get/gbf87346d5094e73e9bb539a02cd3a74aa1e795b171c88546f41a2b000930a44b7adf4f3c29bd1831adf783205d02fe9f_640.jpg',
    'https://pixabay.com/get/gab234ee57cac2cea8fd22538c053251428f68161eda9b711274c2a8eaf0b90afc861d7d1ceaf227bc92e82d35f95d3200722891743c9977200370013911c60ad_640.jpg',
    'https://pixabay.com/get/g1cfc047b1724b6d413d6202a6f23aa3a45a9a0a72adc6cd75c8765c9c17256518374c29f9371a7436688231916fed3cf1f10a8d38c92f13dbc0385c58a5dd347_640.jpg',
    'https://pixabay.com/get/gb39577d1d60d7f763ccf797fafad23a1cc7bfc405069172edff98aab8b21d97ad814dff2f11e7b14ee2ad7e779e91ff275dd630f99372921894fc90a0824541b_640.jpg',
    'https://pixabay.com/get/g1be97317c65418b6337d30477aec503bb8398b99f449205c3e2754dbec571d6e8d4f42b9460c5a3b37dee1de2d87f3292a85ffd3c658d70d93aa1d4f7cdc71d7_640.jpg',
    'https://pixabay.com/get/g59c67a223561343f99dc15c26c7a1cc8e821b2720f7d25f6f19d6fa95546e7eee2ec810c3985077c3c44a7a935dd20fb_640.jpg'
  ];
  const title = 'Stylish designer loft';
  const location = 'Paris, France';
  const rating = 4.9;
  const nightly = 220;
  const host = { name: 'Alexandra', avatar: 'https://i.pravatar.cc/150?img=47' };
  const tags = ['Great location', 'Fast Wi‑Fi', 'Self check-in'];

  const nights = dates?.start && dates?.end ? 3 : 1; // Example calculation
  const subtotal = nightly * nights;
  const fees = Math.round(subtotal * 0.12);
  const total = subtotal + fees;
  const bookNow = () => {
    window.alert('Reservation requested');
  };

  const [page, setPage] = useState(1);
  const [newReview, setNewReview] = useState("");
  const reviews = [
    { id: 1, name: 'Sam', avatar: 'https://i.pravatar.cc/150?img=5', rating: 5, date: 'Jun 2025', comment: 'Amazing place and location. Very clean and cozy!' },
    { id: 2, name: 'Jordan', avatar: 'https://i.pravatar.cc/150?img=12', rating: 4, date: 'May 2025', comment: 'Great host and fast Wi‑Fi. Would stay again.' }
  ];
  const submitReview = () => {
    if (!newReview.trim()) return;
    window.alert('Review submitted');
    setNewReview("");
  };

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
        <section className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6">
            {/* Left column: gallery + summary */}
            <div className="space-y-4 min-w-0">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {gallery.slice(0, 6).map((src, idx) => (
                  <Image
                    key={idx}
                    src={src}
                    alt={`Photo ${idx + 1}`}
                    removeWrapper
                    className={
                      "h-36 md:h-44 w-full object-cover rounded-xl " +
                      (idx === 0 ? "col-span-2 md:col-span-2 row-span-2 h-44 md:h-72" : "")
                    }
                  />
                ))}
              </div>

              <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
                <CardBody className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h1 className="text-2xl font-semibold text-[var(--color-text)]">{title}</h1>
                      <p className="text-sm text-[var(--color-text)]/80 flex items-center gap-1">
                        <MapIcon className="w-4 h-4 text-[var(--color-text)]/60" />
                        {location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StarIcon className="w-5 h-5 text-[var(--color-accent)]" />
                      <span className="text-[var(--color-text)] text-sm">{rating}</span>
                    </div>
                  </div>
                  <User
                    name={host.name}
                    description={<span className="text-[var(--color-text)]/70 text-sm">Host</span>}
                    avatarProps={{ src: host.avatar }}
                    className="text-[var(--color-text)]"
                  />
                  <div className="flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <Chip key={t} className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                        {t}
                      </Chip>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </div>

            {/* Right column: booking widget */}
            <aside className="min-w-0">
              <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl sticky top-20">
                <CardBody className="p-5 space-y-4">
                  <div className="flex items-end justify-between">
                    <div className="flex items-end gap-1">
                      <span className="text-[var(--color-text)] text-lg font-semibold">${nightly}</span>
                      <span className="text-[var(--color-text)]/70 text-sm">/night</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <StarIcon className="w-4 h-4 text-[var(--color-accent)]" />
                      <span className="text-[var(--color-text)] text-sm">{rating}</span>
                    </div>
                  </div>
                  <DateRangePicker
                    label="Your dates"
                    calendarIcon={<CalendarIcon className="w-4 h-4 text-[var(--color-text)]" />}
                    value={dates}
                    onChange={setDates}
                    classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', label: 'text-[var(--color-text)]' }}
                  />
                  <Select
                    label="Guests"
                    selectedKeys={[String(guests)]}
                    onSelectionChange={(keys) => setGuests(Number(Array.from(keys)[0] || 1))}
                    classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <SelectItem key={String(n)}>{n} {n === 1 ? 'guest' : 'guests'}</SelectItem>
                    ))}
                  </Select>
                  <Divider className="bg-[var(--color-border)]" />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text)]/80">Subtotal</span>
                    <span className="text-[var(--color-text)]">${subtotal}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text)]/80">Taxes & fees</span>
                    <span className="text-[var(--color-text)]">${fees}</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-semibold">
                    <span className="text-[var(--color-text)]">Total</span>
                    <span className="text-[var(--color-text)]">${total}</span>
                  </div>
                  <Button className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={bookNow}>Reserve</Button>
                </CardBody>
              </Card>
            </aside>
          </div>
        </section>

        <section className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Amenities */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
                <CardBody className="p-5">
                  <h3 className="text-lg font-semibold text-[var(--color-text)] mb-3">Amenities</h3>
                  <Accordion selectionMode="multiple" className="text-[var(--color-text)]">
                    <AccordionItem key="comfort" title={<span className="text-[var(--color-text)]">Comfort</span>}>
                      <div className="flex flex-wrap gap-2">
                        {['Air conditioning', 'Heating', 'Washer', 'Dryer'].map((a) => (
                          <Chip key={a} className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">{a}</Chip>
                        ))}
                      </div>
                    </AccordionItem>
                    <AccordionItem key="work" title={<span className="text-[var(--color-text)]">Work & Wi‑Fi</span>}>
                      <div className="flex flex-wrap gap-2">
                        {['Fast Wi‑Fi', 'Workspace', '24/7 access'].map((a) => (
                          <Chip key={a} className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">{a}</Chip>
                        ))}
                      </div>
                    </AccordionItem>
                  </Accordion>
                </CardBody>
              </Card>

              {/* Reviews */}
              <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
                <CardBody className="p-5 space-y-4">
                  <h3 className="text-lg font-semibold text-[var(--color-text)]">Reviews</h3>
                  <div className="space-y-3">
                    {reviews.map((r) => (
                      <ReviewItem key={r.id} name={r.name} avatarUrl={r.avatar} rating={r.rating} stayDate={r.date} comment={r.comment} />
                    ))}
                  </div>
                  <div className="flex justify-center">
                    <Pagination page={page} total={3} onChange={setPage} className="text-[var(--color-text)]" />
                  </div>
                  <div className="pt-2 space-y-2">
                    <Textarea
                      label="Add a review"
                      labelPlacement="outside-top"
                      placeholder="Share your experience..."
                      value={newReview}
                      onValueChange={setNewReview}
                      classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', label: 'text-[var(--color-text)]' }}
                    />
                    <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={submitReview}>Submit</Button>
                  </div>
                </CardBody>
              </Card>
            </div>

            {/* Host Info */}
            <aside className="space-y-4">
              <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
                <CardBody className="p-5 space-y-3">
                  <h3 className="text-lg font-semibold text-[var(--color-text)]">Host</h3>
                  <User
                    name="Alexandra"
                    description={<span className='text-[var(--color-text)]/70 text-sm'>Superhost • Joined 2019</span>}
                    avatarProps={{ src: 'https://i.pravatar.cc/150?img=47' }}
                    className="text-[var(--color-text)]"
                  />
                  <p className="text-sm text-[var(--color-text)]/80">Friendly host with quick responses. Loves helping guests discover the best local spots.</p>
                  <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Message host</Button>
                </CardBody>
              </Card>
            </aside>
          </div>
        </section>
      </div>
    </div>
  );
}
