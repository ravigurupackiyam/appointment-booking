import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client, { getErrors } from '../api/client';
// import Pagination from '../components/Pagination';
// import useDebounce from '../hooks/useDebounce'

export default function Providers() {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [providers, setProviders] = useState([]);
    const [lastPage, setLastPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    return (
        <div>
            <h1>Find a provider</h1>

            <input
                type="search"
                placeholder="Search by business name…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search"
            />

            {error && <p className="field-error">{error}</p>}
            {loading && <p className="muted">Loading…</p>}

            {!loading && !error && providers.length === 0 && (
                <p className="muted">No providers found.</p>
            )}
        </div>
    );
}