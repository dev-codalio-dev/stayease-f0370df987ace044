
        import React from "react";
import { Card, CardBody, User, Chip } from "@heroui/react";
import { StarIcon } from "@heroicons/react/24/outline";
        export default function ReviewItem({ name, avatarUrl, rating = 5, stayDate = 'recently', comment, tag }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4 space-y-3">
    <div className="flex items-center justify-between">
    <User
    name={name}
    description={<span className="text-[var(--color-text)]/70 text-sm">Stayed {stayDate}</span>}
    avatarProps={{ src: avatarUrl }}
    className="text-[var(--color-text)]"
    />
    <div className="flex items-center gap-1 bg-[var(--color-background)]/70 rounded-xl px-2 py-1 border border-[var(--color-border)]">
    <StarIcon className="w-4 h-4 text-[var(--color-accent)]" />
    <span className="text-xs text-[var(--color-text)]">{rating}</span>
    </div>
    </div>
    <p className="text-[var(--color-text)] text-sm leading-relaxed">{comment}</p>
    {tag && <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">{tag}</Chip>}
    </CardBody>
    </Card>
        );
        }
