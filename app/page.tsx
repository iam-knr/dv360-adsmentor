import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Landing } from '@/components/landing/Landing';
import { getSessionUser } from '@/lib/auth/session';
import { homeFor } from '@/lib/scope/home';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'DV360 Simulator: practise Display & Video 360 in your own sandbox',
  description:
    'A DV360 practice sandbox for students and trainers. Build campaigns, insertion orders and line items, set targeting and read delivery reports. Request access on WhatsApp.',
};

// "/" (routes.md 3.1): a signed in person goes to their home (student: sandbox Overview). Signed out, the page stays
// public and shows the landing page with the WhatsApp access request.
export default async function HomePage() {
  const user = await getSessionUser();
  if (user) redirect(await homeFor(user));
  return <Landing />;
}
