'use client';

import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useEffect } from 'react';
import LocationGrid from '@/components/LocationGrid';

export default function LocationsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
      if (status === 'unauthenticated') {
        router.push("/login");
      }
    }, [status, router]);

  
    if (status !== 'authenticated') return null;

  return (
    <main>
      <div className="locations-container">
        <div className="locations-header">
          <h1>Study Locations</h1>
          <p>Discover the best places to study in Athens</p>
        </div>
        <LocationGrid />
      </div>

      <Link href="/add-location">
        <button className="add-item-locations">+</button>
      </Link>
    </main>
  );
}
