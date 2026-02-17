
        import React from "react";
import { Card, CardBody, Listbox, ListboxItem, Button } from "@heroui/react";
import { useNavigate, useLocation } from "react-router-dom";
import { HomeIcon, CalendarIcon, BanknotesIcon, BuildingOfficeIcon } from "@heroicons/react/24/outline";
        export default function HostSidebarNav({}) {
  const navigate = useNavigate();
  const location = useLocation();
  const activeKey = location.pathname.startsWith('/host') ? location.pathname.split('/').slice(0,3).join('/') : '/host';
  const handleNav = (key) => navigate(key);
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl h-full">
    <CardBody className="p-3">
    <div className="mb-3 px-2">
    <span className="text-sm font-semibold text-[var(--color-text)]">Host center</span>
    </div>
    <Listbox aria-label="Host navigation" selectedKeys={[activeKey]} onAction={(key) => handleNav(key)} className="text-[var(--color-text)]">
    <ListboxItem key="/host" startContent={<HomeIcon className="w-5 h-5 text-[var(--color-text)]" />}>
    Overview
    </ListboxItem>
    <ListboxItem key="/host/listings" startContent={<BuildingOfficeIcon className="w-5 h-5 text-[var(--color-text)]" />}>
    Listings
    </ListboxItem>
    <ListboxItem key="/host/bookings" startContent={<CalendarIcon className="w-5 h-5 text-[var(--color-text)]" />}>
    Bookings
    </ListboxItem>
    <ListboxItem key="/host/payments" startContent={<BanknotesIcon className="w-5 h-5 text-[var(--color-text)]" />}>
    Payments
    </ListboxItem>
    </Listbox>
    <div className="mt-4 px-2">
    <Button className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Create listing</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
