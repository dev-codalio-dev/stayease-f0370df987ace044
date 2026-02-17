import { Button, Card, CardBody, Checkbox, Divider, Input, Link, Select, SelectItem } from "@heroui/react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [country, setCountry] = useState('us');
    const [agree, setAgree] = useState(false);
    const handleSubmit = (e) => {
      e.preventDefault();
      if (!agree) return window.alert('Please agree to the terms');
      navigate('/');
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="py-10">
      <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardBody className="p-6 space-y-4">
      <h1 className="text-xl font-semibold text-[var(--color-text)]">Create your account</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <Input label="Full name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} type="email" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Input label="Password" labelPlacement="outside-top" value={password} onValueChange={setPassword} type="password" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Input label="Confirm password" labelPlacement="outside-top" value={confirm} onValueChange={setConfirm} type="password" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Select label="Country" labelPlacement="outside-top" selectedKeys={[country]} onSelectionChange={(keys)=>setCountry(Array.from(keys)[0]||'us')} classNames={{ trigger: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12', popoverContent: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl', label: 'text-[var(--color-text)]' }}>
      <SelectItem key="us">United States</SelectItem>
      <SelectItem key="uk">United Kingdom</SelectItem>
      <SelectItem key="ca">Canada</SelectItem>
      </Select>
      <div className="md:col-span-2 flex items-start gap-2">
      <Checkbox isSelected={agree} onValueChange={setAgree} className="text-[var(--color-text)]">I agree to the Terms & Privacy</Checkbox>
      </div>
      <div className="md:col-span-2">
      <Button type="submit" className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Create account</Button>
      </div>
      </form>
      <Divider className="bg-[var(--color-border)]" />
      <p className="text-[var(--color-text)]/80 text-sm">Already have an account? <Link href="/login" className="text-[var(--color-primary)]">Sign in</Link></p>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
