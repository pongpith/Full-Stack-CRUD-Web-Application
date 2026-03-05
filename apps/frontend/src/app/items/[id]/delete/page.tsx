'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function DeleteItemPage() {
    const [item, setItem] = useState<{ title: string } | null>(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const params = useParams();
    const router = useRouter();
    const id = params.id;

    useEffect(() => {
        fetchItem();
    }, [id]);

    const fetchItem = async () => {
        try {
            const data = await apiFetch(`/items/${id}`);
            setItem(data);
        } catch (err: any) {
            alert(err.message);
            router.push('/');
        } finally {
            setFetching(false);
        }
    };

    const handleDelete = async () => {
        setLoading(true);
        try {
            await apiFetch(`/items/${id}`, { method: 'DELETE' });
            router.push('/');
            router.refresh();
        } catch (err: any) {
            alert(err.message);
            setLoading(false);
        }
    };

    if (fetching) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;

    return (
        <div style={{ maxWidth: '400px', margin: '4rem auto' }} className="glass-card container animate-in">
            <h2 style={{ marginBottom: '1rem', color: 'var(--error)' }}>Confirm Deletion</h2>
            <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                Are you sure you want to delete <strong>"{item?.title}"</strong>? This action cannot be undone.
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={handleDelete} className="danger" style={{ flex: 1 }} disabled={loading}>
                    {loading ? 'Deleting...' : 'Yes, Delete'}
                </button>
                <Link href="/" className="btn secondary" style={{ flex: 1, textAlign: 'center' }}>
                    Cancel
                </Link>
            </div>
        </div>
    );
}
