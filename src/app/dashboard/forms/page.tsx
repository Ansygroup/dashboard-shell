import { auth } from '@/lib/auth/server';
import { redirect } from 'next/navigation';

export default async function Page() {
  await auth.protect();

  redirect('/dashboard/forms/basic');
}
