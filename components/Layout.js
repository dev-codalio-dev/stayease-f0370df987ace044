
        import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Badge, Switch, Card } from "@heroui/react";
import { 
  HomeIcon,
  MagnifyingGlassIcon,
  BellIcon,
  ChevronDownIcon,
  UserIcon,
  Cog6ToothIcon,
  ArrowRightIcon,
  SunIcon,
  MoonIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");

  // theme state: true => light theme
  const [isLight, setIsLight] = useState(() => {
  if (typeof document !== 'undefined') {
  return document.documentElement.getAttribute('data-theme') === 'light';
  }
  return false;
  });

  const toggleTheme = (val) => {
  setIsLight(val);
  if (typeof document !== 'undefined') {
  if (val) {
  document.documentElement.setAttribute('data-theme', 'light');
  } else {
  document.documentElement.removeAttribute('data-theme');
  }
  }
  };

  const handleSearchSubmit = (e) => {
  e.preventDefault();
  if (!search.trim()) return;
  navigate(`/search?query=${encodeURIComponent(search.trim())}`);
  };
        return (
            <div className="min-h-screen w-full bg-[var(--color-background)] text-[var(--color-text)] flex">
    {/* Sidebar */}
    <aside className="hidden md:flex md:w-64 xl:w-72 p-4">
    <Card className="w-full h-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-primary flex flex-col">
    <div className="p-4 border-b border-[var(--color-border)] flex items-center gap-3">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
    <HomeIcon className="w-5 h-5 text-[var(--color-primary)]" />
    </div>
    <span className="text-lg font-semibold text-[var(--color-text)]">StayEase</span>
    </div>
    <nav className="flex-1 p-3">
    <ul className="flex flex-col gap-1">
    <li>
    <NavLink to="/" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className="flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] text-[var(--color-text)]">
    <HomeIcon className="w-5 h-5 text-[inherit]" />
    <span className="text-[inherit] text-sm">Home</span>
    </NavLink>
    </li>
    </ul>
    </nav>
    <div className="p-4 border-t border-[var(--color-border)]">
    <div className="rounded-xl bg-[var(--color-background)]/60 p-3">
    <p className="text-xs text-[var(--color-text)]/80">Tip: Use the header search to quickly find stays anywhere in the world.</p>
    </div>
    </div>
    </Card>
    </aside>

    {/* Content area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header Navbar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-50 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)] rounded-none">
    <NavbarContent justify="start" className="gap-2 md:gap-3">
    <NavbarMenuToggle className="text-[var(--color-text)] md:hidden" />
    <NavbarBrand className="md:hidden">
    <span className="font-bold text-[var(--color-text)]">StayEase</span>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent justify="center" className="flex-1">
    <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl">
    <Input
    aria-label="Search stays"
    labelPlacement="outside"
    placeholder="Search by city, landmark, or property..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl h-12",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-5 h-5 text-[var(--color-text)]" />}
    endContent={<Button size="sm" type="submit" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Search</Button>}
    />
    </form>
    </NavbarContent>

    <NavbarContent justify="end" className="gap-2 md:gap-3 pr-2">
    {/* Theme toggle */}
    <Switch
    size="sm"
    isSelected={isLight}
    onValueChange={toggleTheme}
    classNames={{
    base: "px-0",
    }}
    thumbIcon={({isSelected, className}) => (
    isSelected ? <SunIcon className={`${className} text-[var(--color-accent)]`} /> : <MoonIcon className={`${className} text-[var(--color-text)]`} />
    )}
    />

    {/* Notifications */}
    <Dropdown>
    <DropdownTrigger>
    <Button variant="light" isIconOnly className="rounded-xl text-[var(--color-text)] hover:text-[var(--color-primary)]">
    <div className="relative">
    <BellIcon className="w-6 h-6 text-current" />
    <Badge content="3" color="danger" className="absolute -top-2 -right-2" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]" }}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">Your booking in Paris was confirmed</DropdownItem>
    <DropdownItem key="n2" className="text-[var(--color-text)]">New message from a host</DropdownItem>
    <DropdownItem key="n3" className="text-[var(--color-text)]">Weekly deals are live</DropdownItem>
    </DropdownMenu>
    </Dropdown>

    {/* Become a host CTA */}
    <Button onPress={() => navigate('/host')} className="hidden sm:flex rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)] hover:opacity-90">Become a Host</Button>

    {/* User menu */}
    <Dropdown placement="bottom-end">
    <DropdownTrigger>
    <Button variant="light" className="rounded-xl px-2">
    <div className="flex items-center gap-2">
    <Avatar name="U" className="w-7 h-7" />
    <ChevronDownIcon className="w-4 h-4 text-[var(--color-text)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[220px]" }}>
    <DropdownItem key="profile" onPress={() => navigate('/profile')} startContent={<UserIcon className="w-4 h-4 text-[var(--color-text)]" />}>Profile</DropdownItem>
    <DropdownItem key="bookings" onPress={() => navigate('/my-bookings')}>My Bookings</DropdownItem>
    <DropdownItem key="listings" onPress={() => navigate('/host')}>My Listings</DropdownItem>
    <DropdownItem key="settings" startContent={<Cog6ToothIcon className="w-4 h-4 text-[var(--color-text)]" />}>Settings</DropdownItem>
    <DropdownItem key="logout" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>

    <NavbarMenu className="bg-[var(--color-background)] text-[var(--color-text)] md:hidden">
    <NavbarMenuItem>
    <NavLink to="/" activeClassName="text-[var(--color-primary)]" className="text-[var(--color-text)]">Home</NavLink>
    </NavbarMenuItem>
    <NavbarMenuItem>
    <Button onPress={() => navigate('/host')} className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)] w-full">Become a Host</Button>
    </NavbarMenuItem>
    </NavbarMenu>
    </Navbar>

    {/* Page content */}
    <main className="flex-1 min-h-0">
    {children}
    </main>
    </div>
    </div>
        );
        }
