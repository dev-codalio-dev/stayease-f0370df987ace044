
        import React from "react";
import { Card, CardHeader, CardBody, CardFooter, Image, Button, Chip, Badge } from "@heroui/react";
import { MapIcon, StarIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
        export default function PropertyCard({ id, title, imageUrl, price, rating = 4.8, location = "", city = "", subtitle = "", type = "Stay", badgeContent }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-primary hover:shadow-[var(--color-primary)]/30 transition-all duration-300 hover:-translate-y-0.5">
    <CardBody className="p-0">
    <div className="relative">
    <Image removeWrapper src={imageUrl} alt={title} className="w-full h-48 object-cover rounded-t-2xl" />
    <div className="absolute top-3 left-3">
    <Chip size="sm" className="rounded-xl bg-[var(--color-background)]/70 text-[var(--color-text)]">{location}</Chip>
    </div>
    <div className="absolute top-3 right-3">
    <div className="bg-[var(--color-background)]/80 rounded-xl px-2 py-1 flex items-center gap-1 border border-[var(--color-border)]">
    <StarIcon className="w-4 h-4 text-[var(--color-accent)]" />
    <span className="text-xs text-[var(--color-text)]">{rating?.toFixed?.(1) ?? rating}</span>
    </div>
    </div>
    </div>
    <div className="p-4 space-y-2">
    <h3 className="text-[var(--color-text)] font-semibold text-base leading-tight line-clamp-1">{title}</h3>
    <p className="text-[var(--color-text)]/80 text-sm flex items-center gap-1">
    <MapIcon className="w-4 h-4 text-[var(--color-text)]/60" />
    <span className="text-[inherit] line-clamp-1">{subtitle || city || location}</span>
    </p>
    <div className="flex items-center justify-between pt-2">
    <div className="flex items-end gap-1">
    <span className="text-[var(--color-text)] text-sm">From</span>
    <span className="text-[var(--color-text)] font-semibold">${price}</span>
    <span className="text-[var(--color-text)]/70 text-xs">/night</span>
    </div>
    <Badge content={badgeContent || "New"} color="secondary">
    <span className="text-xs px-2 py-1 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)]">{type || "Stay"}</span>
    </Badge>
    </div>
    </div>
    </CardBody>
    <CardFooter className="p-4 pt-0">
    <Link to={`/properties/${id}`} className="w-full">
    <Button size="md" className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90">View details</Button>
    </Link>
    </CardFooter>
    </Card>
        );
        }
