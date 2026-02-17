
        import React from "react";
import { Card, CardHeader, CardBody, CardFooter, Button, Chip } from "@heroui/react";
import { CalendarIcon, MapIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
        export default function BookingCard({ propertyId, title, location, dateRange, guests, total, status = 'Upcoming', onCancel }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardHeader className="flex items-center justify-between gap-2 p-4 border-b border-[var(--color-border)]">
    <div className="flex flex-col">
    <span className="text-[var(--color-text)] font-semibold text-base">{title}</span>
    <span className="text-[var(--color-text)]/70 text-sm flex items-center gap-1">
    <MapIcon className="w-4 h-4 text-[var(--color-text)]/60" />
    {location}
    </span>
    </div>
    <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">{status}</Chip>
    </CardHeader>
    <CardBody className="p-4 text-sm text-[var(--color-text)]">
    <div className="flex items-center gap-2">
    <CalendarIcon className="w-4 h-4 text-[var(--color-text)]/60" />
    <span className="text-[inherit]">{dateRange}</span>
    </div>
    <p className="mt-2 text-[var(--color-text)]/80">{guests} guests • ${total} total</p>
    </CardBody>
    <CardFooter className="p-4 pt-0 flex gap-2">
    <Link to={`/properties/${propertyId}`} className="flex-1">
    <Button className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">View</Button>
    </Link>
    <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={onCancel}>Cancel</Button>
    </CardFooter>
    </Card>
        );
        }
