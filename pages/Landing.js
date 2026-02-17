import PropertyCard from "../components/PropertyCard";
import { ArrowRightIcon, CalendarIcon, CheckIcon, GiftIcon, HomeIcon, MagnifyingGlassIcon, MapIcon, UsersIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, Chip, DateRangePicker, Input, Select, SelectItem } from "@heroui/react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Landing() {
    const navigate = useNavigate();
    const [location, setLocation] = useState("");
    const [dates, setDates] = useState({ start: null, end: null });
    const [guests, setGuests] = useState(2);
    const popular = ["Paris", "New York", "Tokyo", "Lisbon", "Bali"];
    const handleHeroSearch = (e) => {
      e.preventDefault();
      const params = new window.URLSearchParams();
      if (location) params.set('location', location);
      if (dates?.start && dates?.end) {
        params.set('start', String(dates.start));
        params.set('end', String(dates.end));
      }
      if (guests) params.set('guests', String(guests));
      navigate(`/search?${params.toString()}`);
    };
    const featured = [
      { id: 1, title: 'Modern Loft in the City', imageUrl: 'https://pixabay.com/get/ge162cc2fc052f0767e9d823cfe2ca8a8f71e6ca8ad504c1b90e8721a88f4349c367fb931f670bdb928b1713398fbf6355d67396c9007f126c74f398d6708e571_640.jpg', price: 120, rating: 4.8, location: 'Downtown' },
      { id: 2, title: 'Cozy Lake House', imageUrl: 'https://pixabay.com/get/g21202fbac1eead66e1966de4bf7524ef16dc4763cc1495e829d5f2539d3421e67f20f57923009d84c23286e1809195b3864564728b1d77d6446c0597af98fc88_640.jpg', price: 190, rating: 4.9, location: 'Lakeside' },
      { id: 3, title: 'Sunny Beachfront Apartment', imageUrl: 'https://pixabay.com/get/g1dd3b3754b9460f38d4cc8c4a33f8fcd06ca28839ec8a0c74848903af695566c5a274ab99ebbf9c4eb89eae6b829b193cbb9609e6e6ac6ce4c6b0ad22a19bc7e_640.jpg', price: 220, rating: 4.7, location: 'Seaside' },
      { id: 4, title: 'Minimalist Studio', imageUrl: 'https://pixabay.com/get/ga5564afcbd467d8a349341e2ff699e86c753239c4c665d519ee8bd7ce405b851373ff97733d1312f1e641828bad5eb1c57adf77518bb087bf1c82ecd7747596c_640.jpg', price: 90, rating: 4.6, location: 'City Center' },
      { id: 5, title: 'Countryside Retreat', imageUrl: 'https://pixabay.com/get/g60dbbf71c87b7cd93f69dc93a79df70f224c8946cf2bb7c3c86fb800a1cb9eb37f8f82177bc3c2281bde5854bc76fb89_640.jpg', price: 150, rating: 4.8, location: 'Countryside' },
      { id: 6, title: 'Scandinavian Getaway', imageUrl: 'https://pixabay.com/get/g164cadb47fbf17841cb9ea0505eb9e8c3d641b377b76fe65e175134a9e30c92703d1780911a3d7a22a8d00f781221487d1d0c94e27ec9336263321f6611942d2_640.jpg', price: 175, rating: 4.7, location: 'Nordic' },
      { id: 7, title: 'Mountain Chalet', imageUrl: 'https://pixabay.com/get/g36257e6173fcc34a6a1424546eb881aae92117fa9ce2d16d71bedc81d45a5182a7148525d47fcaf886da4bfd70aba9ede8dbd39439aa3d5464f2ee76026226ad_640.jpg', price: 250, rating: 4.9, location: 'Alps' },
      { id: 8, title: 'Urban Penthouse', imageUrl: 'https://pixabay.com/get/gf704c7e8645f44f7ff129a978acf0f5d164b243a7a6e7137281b32d1ab694fdd8b1aac3cfeef8430495fb69e0cd12c1c3da2f804de7b2dc274b38dca9f23ead1_640.jpg', price: 310, rating: 4.8, location: 'Uptown' }
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="relative py-14 rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/25 via-[var(--color-secondary)]/10 to-[var(--color-background)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_var(--color-primary)/20_0%,_transparent_40%),_radial-gradient(circle_at_80%_0%,_var(--color-accent)/15_0%,_transparent_45%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-text)]">Find your next stay</h1>
      <p className="text-[var(--color-text)]/85 text-base md:text-lg max-w-2xl mx-auto">Explore unique homes, boutique hotels, and more — from city breaks to remote escapes.</p>
      </div>

      <Card className="mt-8 bg-[var(--color-surface)]/90 border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardBody className="p-4 md:p-6">
      <form onSubmit={handleHeroSearch} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
      <Input
      label="Location"
      labelPlacement="outside-top"
      placeholder="Where to? (e.g., Paris)"
      value={location}
      onValueChange={setLocation}
      startContent={<MapIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      />
      <DateRangePicker
      label="Dates"
      calendarIcon={<CalendarIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
      label: "text-[var(--color-text)]"
      }}
      value={dates}
      onChange={setDates}
      />
      <Select
      label="Guests"
      labelPlacement="outside-top"
      selectedKeys={guests ? [String(guests)] : []}
      onSelectionChange={(keys) => setGuests(Number(Array.from(keys)[0] || 1))}
      classNames={{
      trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      label: "text-[var(--color-text)]"
      }}
      >
      {[1,2,3,4,5,6,7,8].map((n) => (
      <SelectItem key={String(n)}>{n} {n === 1 ? 'guest' : 'guests'}</SelectItem>
      ))}
      </Select>
      <Button type="submit" className="h-12 rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] flex items-center justify-center gap-2">
      <MagnifyingGlassIcon className="w-5 h-5 text-[var(--color-text)]" />
      <span className="text-[var(--color-text)] font-semibold">Search</span>
      </Button>
      </form>
      <div className="flex flex-wrap gap-2 mt-4">
      {popular.map((p) => (
      <Chip key={p} className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">{p}</Chip>
      ))}
      </div>
      </CardBody>
      </Card>
      </div>
      </section>

  <section className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-4">
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Featured listings</h2>
      <a href="/properties" className="text-sm text-[var(--color-primary)] hover:opacity-80">View all</a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {featured.map((item) => (
      <PropertyCard key={item.id} {...item} />
      ))}
      </div>
      </div>
      </section>
  <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">How it works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/15 flex items-center justify-center">
      <MagnifyingGlassIcon className="w-5 h-5 text-[var(--color-primary)]" />
      </div>
      <h3 className="text-[var(--color-text)] font-semibold">Search</h3>
      <p className="text-[var(--color-text)]/80 text-sm">Discover homes, apartments, and more across thousands of destinations.</p>
      <Chip className="w-fit rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">Tip</Chip>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-secondary)]/15 flex items-center justify-center">
      <CalendarIcon className="w-5 h-5 text-[var(--color-secondary)]" />
      </div>
      <h3 className="text-[var(--color-text)] font-semibold">Book</h3>
      <p className="text-[var(--color-text)]/80 text-sm">Choose your dates and secure your stay in a few clicks.</p>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Learn more</Button>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-5 space-y-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-accent)]/15 flex items-center justify-center">
      <CheckIcon className="w-5 h-5 text-[var(--color-accent)]" />
      </div>
      <h3 className="text-[var(--color-text)] font-semibold">Enjoy</h3>
      <p className="text-[var(--color-text)]/80 text-sm">Check in, relax, and make the most of your trip.</p>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Get started</Button>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>
  <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <CardBody className="p-6 flex flex-col md:flex-row items-center gap-5">
      <div className="w-12 h-12 rounded-2xl bg-[var(--color-secondary)]/20 flex items-center justify-center">
      <HomeIcon className="w-6 h-6 text-[var(--color-secondary)]" />
      </div>
      <div className="flex-1">
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Become a host</h3>
      <p className="text-[var(--color-text)]/80 text-sm">List your place and start earning. We provide the tools to manage your bookings with ease.</p>
      </div>
      <Link to="/host" className="w-full md:w-auto">
      <Button className="w-full md:w-auto rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)] flex items-center gap-2">
      Get started
      <ArrowRightIcon className="w-4 h-4 text-[var(--color-text)]" />
      </Button>
      </Link>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <CardBody className="p-6 flex items-center gap-5">
      <div className="w-12 h-12 rounded-2xl bg-[var(--color-accent)]/20 flex items-center justify-center">
      <GiftIcon className="w-6 h-6 text-[var(--color-accent)]" />
      </div>
      <div className="flex-1">
      <div className="flex items-center gap-2 mb-1">
      <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">New</Chip>
      <span className="text-xs text-[var(--color-text)]/70">Members-only</span>
      </div>
      <h3 className="text-[var(--color-text)] font-semibold text-lg">Loyalty rewards</h3>
      <p className="text-[var(--color-text)]/80 text-sm">Join StayEase Rewards and earn points on every stay to redeem on future trips.</p>
      </div>
      <Link to="/profile" className="w-full md:w-auto">
      <Button variant="bordered" className="w-full md:w-auto rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Join now</Button>
      </Link>
      </CardBody>
      </Card>
      </div>
      </div>
      </section>
      </div>
    </div>
  );
}
