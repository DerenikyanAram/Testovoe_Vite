import { FormEvent, useState } from 'react';


interface Props {
    onAdd: (text: string) => void;
}


export default function TodoForm({ onAdd }: Props) {
    const [text, setText] = useState('');


    const submit = (e: FormEvent) => {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) return;
        onAdd(trimmed);
        setText('');
    };


    return (
        <form className="form" onSubmit={submit}>
    <input
        className="input"
    placeholder="Новая задача…"
    value={text}
    onChange={(e) => setText(e.target.value)}
    aria-label="Текст задачи"
    />
    <button className="btn primary" type="submit">Добавить</button>
        </form>
);
}