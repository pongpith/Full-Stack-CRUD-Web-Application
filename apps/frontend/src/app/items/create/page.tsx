'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiFetch } from '@/lib/api';

export default function CreateItemPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('pending');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await apiFetch('/items', {
                method: 'POST',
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

    return (
        <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
            <header style={{ marginBottom: '2rem' }}>
                <Link href="/" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>← Back to Dashboard</Link>
                <h1 style={{ marginTop: '0.5rem' }}>Create New Item</h1>
            </header>

            <form onSubmit={handleSubmit} className="glass-card container animate-in">
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        placeholder="Enter item title"
                    />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                        placeholder="Enter item details"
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
                        {loading ? 'Creating...' : 'Create Item'}
                    </button>
                    <Link href="/" className="btn secondary" style={{ flex: 1, textAlign: 'center' }}>Cancel</Link>
                </div>
            </form>
        </div>
    );
}
