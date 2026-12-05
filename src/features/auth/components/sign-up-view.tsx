'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignUpViewPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const res = await fetch('/api/auth/sign-up', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    setBusy(false);
    if (res.ok) router.push('/dashboard/overview');
    else setError((await res.json().catch(() => ({}))).error || 'Sign-in failed');
  }

  return (
    <div className='mx-auto flex w-full max-w-sm flex-col gap-4 py-16'>
      <h1 className='text-2xl font-semibold'>Sign up</h1>
      <form onSubmit={submit} className='flex flex-col gap-3'>
        <input className='rounded-md border px-3 py-2' type='email' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className='rounded-md border px-3 py-2' type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error ? <p className='text-sm text-red-600'>{error}</p> : null}
        <button className='rounded-md bg-primary px-3 py-2 text-primary-foreground' disabled={busy}>{busy ? 'Signing in...' : 'Sign up'}</button>
      </form>
    </div>
  );
}
