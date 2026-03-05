'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function EditItemPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('pending');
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
            const item = await apiFetch(`/items/${id}`);
            setTitle(item.title);
            setDescription(item.description || '');
            setStatus(item.status);
        } catch (err: any) {
            alert(err.message);
            router.push('/');
        } finally {
            setFetching(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await apiFetch(`/items/${id}`, {
                method: 'PATCH',
                body: JSON.stringify({ title, description, status }),
            });
            router.push('/');
            router.refresh();
        } catch (err: any) {
            alert(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;

    return (
        <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
            <header style={{ marginBottom: '2rem' }}>
                <Link href="/" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>← Back to Dashboard</Link>
                <h1 style={{ marginTop: '0.5rem' }}>Edit Item</h1>
            </header>

            <form onSubmit={handleSubmit} className="glass-card container animate-in">
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                    />
                </div>
                <div className="form-group">
                    <label>Status</label>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        style={{
                            width: '100%',
                            background: 'var(--bg-secondary)',
                            color: 'var(--text-primary)',
                            padding: '0.8rem',
                            borderRadius: '8px',
                            border: '1px solid var(--border-color)'
                        }}
                    >
                        <option value="pending">Pending</option>
                        <option value="done">Done</option>
                    </select>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                    <button type="submit" disabled={loading} style={{ flex: 1 }}>
                        {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <Link href="/" className="btn secondary" style={{ flex: 1, textAlign: 'center' }}>Cancel</Link>
                </div>
            </form>
        </div>
    );
}
