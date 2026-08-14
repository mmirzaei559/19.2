import { useId } from 'react';

function NameField() {
    const id = useId();

    return (
        <div>
            <label htmlFor={id}>نام:</label>
            <input id={id} type="text" />
        </div>
    );
}
