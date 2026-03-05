'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

interface Item {
  id: number;
  title: string;
  description: string;
  status: string;
  createdAt: string;
}

export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const data = await apiFetch('/items');
      setItems(data);
    } catch (err: any) {
      setError('Could not load items. Are you logged in?');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      await apiFetch(`/items/${id}`, { method: 'DELETE' });
      setItems(items.filter(item => item.id !== id));
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading items...</div>;

  return (
    <div className="animate-in">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1>Your Items</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your workspace items from here.</p>
        </div>
        <Link href="/items/create" className="btn">Add New Item</Link>
      </header>

      {error && (
        <div style={{ textAlign: 'center', background: 'var(--bg-secondary)', padding: '3rem', borderRadius: '12px' }}>
          <p style={{ marginBottom: '1.5rem' }}>{error}</p>
          <Link href="/auth/login" className="btn">Login Now</Link>
        </div>
      )}

      {!error && items.length === 0 && (
        <div style={{ textAlign: 'center', background: 'var(--bg-secondary)', padding: '5rem', borderRadius: '12px', border: '1px dashed var(--border-color)' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>No items found.</p>
          <Link href="/items/create" className="btn">Create your first item</Link>
        </div>
      )}

      <div className="card-grid">
        {items.map((item) => (
          <div key={item.id} className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span className={`badge badge-${item.status.toLowerCase()}`}>{item.status}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {new Date(item.createdAt).toLocaleDateString()}
              </span>
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>{item.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              {item.description || 'No description provided.'}
            </p>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <Link href={`/items/${item.id}/edit`} className="btn secondary" style={{ flex: 1, textAlign: 'center' }}>Edit</Link>
              <button onClick={() => handleDelete(item.id)} className="danger" style={{ flex: 1 }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
