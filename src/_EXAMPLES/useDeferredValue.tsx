import { useState, useDeferredValue, type ChangeEvent } from 'react';

type SearchProps = {
    items: string[];
};

function Search({ items }: SearchProps) {
    const [query, setQuery] = useState<string>('');
    const deferredQuery = useDeferredValue(query);

    const filtered = items.filter((item) =>
        item.toLowerCase().includes(deferredQuery.toLowerCase())
    );

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
    };

    return (
        <>
            <input value={query} onChange={handleChange} />
            <ul>
                {filtered.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </>
    );
}

export default Search;
