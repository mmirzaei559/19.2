import { useState, useTransition } from 'react';

function SearchList({ items: {} }) {
    const [query, setQuery] = useState('');
    const [isPending, startTransition] = useTransition();

    function handleChange(e: any) {
        const value = e.target.value;

        setQuery(value); // immediately

        startTransition(() => {
            // Heavy Function like filter....
        });
    }

    return (
        <div>
            <input value={query} onChange={handleChange} />
            {isPending && <p>Loading...</p>}
        </div>
    );
}
