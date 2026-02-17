
        import React, { useMemo, useState } from "react";
import { Accordion, AccordionItem, Checkbox, Slider, Select, SelectItem, Input, Switch, Button, Card, CardBody } from "@heroui/react";
        export default function SearchFilterSidebar({ onApply, onReset, onChange }) {
  const [price, setPrice] = useState([50, 400]);
  const [type, setType] = useState("any");
  const [amenities, setAmenities] = useState(new Set(["Wifi"]));
  const [instant, setInstant] = useState(false);
  const [guests, setGuests] = useState(2);

  const amenityOptions = ["Wifi", "Kitchen", "Washer", "Free parking", "Air conditioning", "Workspace"];

  const toggleAmenity = (name, checked) => {
  setAmenities(prev => {
  const next = new Set(prev);
  if (checked) next.add(name); else next.delete(name);
  return next;
  });
  };

  const buildFilters = () => ({
  price,
  type,
  amenities: Array.from(amenities),
  instant,
  guests
  });

  const handleApply = () => {
  onApply?.(buildFilters());
  onChange?.(buildFilters());
  };

  const handleReset = () => {
  setPrice([50, 400]);
  setType("any");
  setAmenities(new Set());
  setInstant(false);
  setGuests(2);
  onReset?.();
  onChange?.(buildFilters());
  };
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-3">
    <Accordion selectionMode="multiple" defaultExpandedKeys={["price", "amenities"]} className="text-[var(--color-text)]">
    <AccordionItem key="price" title={<span className="text-[var(--color-text)]">Price per night</span>}>
    <div className="px-1 py-2">
    <Slider
    aria-label="Price range"
    maxValue={1000}
    step={10}
    value={price}
    onChange={setPrice}
    className="px-1"
    classNames={{
    label: "text-[var(--color-text)]",
    value: "text-[var(--color-text)]",
    filler: "bg-[var(--color-primary)]",
    track: "bg-[var(--color-border)]"
    }}
    />
    <div className="flex justify-between text-xs mt-1">
    <span className="text-[var(--color-text)]/80">${price[0]}</span>
    <span className="text-[var(--color-text)]/80">${price[1]}</span>
    </div>
    </div>
    </AccordionItem>

    <AccordionItem key="type" title={<span className="text-[var(--color-text)]">Property type</span>}>
    <div className="px-1 py-2">
    <Select
    selectedKeys={type ? [type] : []}
    onSelectionChange={(keys) => setType(Array.from(keys)[0] || "")}
    classNames={{
    trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    label: "text-[var(--color-text)]",
    popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl"
    }}
    >
    <SelectItem key="any">Any</SelectItem>
    <SelectItem key="apartment">Apartment</SelectItem>
    <SelectItem key="house">House</SelectItem>
    <SelectItem key="villa">Villa</SelectItem>
    <SelectItem key="bnb">B&B</SelectItem>
    </Select>
    </div>
    </AccordionItem>

    <AccordionItem key="amenities" title={<span className="text-[var(--color-text)]">Amenities</span>}>
    <div className="grid grid-cols-2 gap-2 py-2">
    {amenityOptions.map((a) => (
    <Checkbox key={a} isSelected={amenities.has(a)} onValueChange={(v) => toggleAmenity(a, v)} className="text-[var(--color-text)]">{a}</Checkbox>
    ))}
    </div>
    </AccordionItem>

    <AccordionItem key="policies" title={<span className="text-[var(--color-text)]">Policies</span>}>
    <div className="flex items-center justify-between py-1">
    <span className="text-sm text-[var(--color-text)]">Instant book</span>
    <Switch isSelected={instant} onValueChange={setInstant} />
    </div>
    <div className="flex items-center gap-2 py-1">
    <Input
    type="number"
    label="Guests"
    labelPlacement="outside-top"
    value={String(guests)}
    onValueChange={(v) => setGuests(Number(v) || 1)}
    classNames={{
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)]",
    label: "text-[var(--color-text)]"
    }}
    min={1}
    />
    </div>
    </AccordionItem>
    </Accordion>

    <div className="flex gap-2 mt-4">
    <Button onPress={handleReset} variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)] flex-1">Reset</Button>
    <Button onPress={handleApply} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] flex-1">Apply</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
