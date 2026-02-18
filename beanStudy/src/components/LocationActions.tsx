'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';

export default function LocationActions({ id }: { id: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this study spot? This action cannot be undone.')) {
      return;
    }

    setIsDeleting(true);

    try {
      const res = await fetch(`/api/locations/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        router.push('/locations');
        router.refresh();
      } else {
        alert('Failed to delete location.');
      }
    } catch (error) {
      console.error('Error deleting location:', error);
      alert('An error occurred.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
      <Link href={`/locations/${id}/edit`}>
        <button className="login-btn" style={{ padding: '0.8rem 1.5rem' }}>
          Edit Location
        </button>
      </Link>
      
      <button 
        onClick={handleDelete} 
        disabled={isDeleting}
        className="logout-btn"
        style={{ padding: '0.8rem 1.5rem' }}
      >
        {isDeleting ? 'Deleting...' : 'Delete Location'}
      </button>
    </div>
  );
}