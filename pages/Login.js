import { Button, Card, CardBody, Checkbox, Divider, Input, Link } from "@heroui/react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(true);
    const handleSubmit = (e) => {
      e.preventDefault();
      // fake auth
      navigate('/');
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="flex flex-col gap-6">
          <section className="py-10">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardBody className="p-6 space-y-4">
      <h1 className="text-xl font-semibold text-[var(--color-text)]">Welcome back</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} type="email" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <Input label="Password" labelPlacement="outside-top" value={password} onValueChange={setPassword} type="password" classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)]', label: 'text-[var(--color-text)]' }} />
      <div className="flex items-center justify-between">
      <Checkbox isSelected={remember} onValueChange={setRemember} className="text-[var(--color-text)]">Remember me</Checkbox>
      <Link href="#" className="text-[var(--color-primary)] text-sm">Forgot password?</Link>
      </div>
      <Button type="submit" className="w-full rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Sign in</Button>
      </form>
      <Divider className="bg-[var(--color-border)]" />
      <p className="text-[var(--color-text)]/80 text-sm">Don't have an account? <Link href="/register" className="text-[var(--color-primary)]">Create one</Link></p>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
