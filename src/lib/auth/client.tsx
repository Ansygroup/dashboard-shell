'use client';
// Client-side auth shim (replaces @clerk/nextjs in the starter's components).
// Wire these hooks to the product's /api/me endpoint when the dashboard goes live.
import * as React from 'react';

type ShUser = {
  id: string;
  fullName: string;
  firstName: string;
  lastName: string;
  imageUrl: string;
  emailAddresses: { emailAddress: string }[];
  primaryEmailAddress?: { emailAddress: string };
} | null;

const UserCtx = React.createContext<any>(null);

export function AuthProvider({ children, user = null }: { children: React.ReactNode; user?: ShUser }) {
  return <UserCtx.Provider value={user}>{children}</UserCtx.Provider>;
}

export function useUser() {
  const user = React.useContext(UserCtx);
  return { isLoaded: true, isSignedIn: !!user, user };
}

export function useAuth() {
  const { user } = useUser();
  return { isLoaded: true, isSignedIn: !!user, userId: user?.id ?? null, orgId: null as string | null, orgRole: null as string | null };
}

export function useClerk() {
  return { signOut: async (_?: any) => { window.location.href = '/auth/sign-in'; }, openUserProfile: (_?: any) => {}, openOrganizationProfile: (_?: any) => {} };
}

export function useOrganization() {
  return { organization: null as any, membership: null as any, isLoaded: true };
}

export function useOrganizationList(_opts?: any) {
  return { isLoaded: true, userMemberships: { data: [] as any[], revalidate: async () => {} }, setActive: async (_: any) => {} };
}

export function SignOutButton({ children, ..._rest }: { children?: React.ReactNode; redirectUrl?: string }) {
  const { signOut } = useClerk();
  return <span onClick={() => signOut()}>{children ?? 'Sign out'}</span>;
}

export function Show({ when, children }: { when: 'signed-in' | 'signed-out'; children: React.ReactNode }) {
  const { isSignedIn } = useAuth();
  const ok = when === 'signed-in' ? isSignedIn : !isSignedIn;
  return ok ? <>{children}</> : null;
}

export function SignedIn({ children }: { children: React.ReactNode }) { return <Show when='signed-in'>{children}</Show>; }
export function SignedOut({ children }: { children: React.ReactNode }) { return <Show when='signed-out'>{children}</Show>; }
