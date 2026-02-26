"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Search({ 
  placeholder = "Search exams, fields...",
  initialQuery = ""
}: { 
  placeholder?: string;
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/exams?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <form onSubmit={handleSearch} style={{ width: '100%', maxWidth: '600px', display: 'flex', gap: '0.5rem' }}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1,
          padding: '1rem 1.5rem',
          borderRadius: '50px',
          border: '1px solid var(--border)',
          backgroundColor: 'var(--secondary)',
          color: 'var(--foreground)',
          fontSize: '1rem',
          outline: 'none',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        }}
      />
      <button 
        type="submit" 
        className="btn btn-primary"
        style={{ borderRadius: '50px', padding: '0 2rem' }}
      >
        Search
      </button>
    </form>
  );
}
