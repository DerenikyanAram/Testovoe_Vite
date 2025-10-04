import { useEffect, useRef, useState } from 'react';
import { Todo } from '../types';


interface Props {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, nextText: string) => void;
}


export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(todo.text);
    const inputRef = useRef<HTMLInputElement>(null);


    useEffect(() => {
        if (editing) inputRef.current?.focus();
    }, [editing]);


    const commit = () => {
        const next = draft.trim();
        if (next && next !== todo.text) onEdit(todo.id, next);
        setEditing(false);
    };


    return (
        <li className="item">
        <label className="checkbox">
        <input
            type="checkbox"
    checked={todo.completed}
    onChange={() => onToggle(todo.id)}
    aria-label="Отметить выполненной"
        />
        </label>


    {editing ? (
            <input
                ref={inputRef}
        className="input inline"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
        if (e.key === 'Enter') commit();
        if (e.key === 'Escape') {
            setDraft(todo.text);
            setEditing(false);
        }
    }}
        />
    ) : (
        <span
            className={todo.completed ? 'text done' : 'text'}
        onDoubleClick={() => setEditing(true)}
        title="Двойной клик для редактирования"
            >
            {todo.text}
            </span>
    )}


    <div className="actions">
    <button className="btn" onClick={() => setEditing((v) => !v)}>
    {editing ? 'Сохранить' : 'Редактировать'}
    </button>
    <button className="btn danger" onClick={() => onDelete(todo.id)}>
    Удалить
    </button>
    </div>
    </li>
);
}