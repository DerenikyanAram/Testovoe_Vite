import { Todo } from '../types';
import TodoItem from './TodoItem';


interface Props {
    items: Todo[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, nextText: string) => void;
}


export default function TodoList({ items, onToggle, onDelete, onEdit }: Props) {
    if (items.length === 0) {
        return <p className="empty">Нет задач для отображения</p>;
    }


    return (
        <ul className="list">
            {items.map((t) => (
                    <TodoItem
                        key={t.id}
                todo={t}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
    />
))}
    </ul>
);
}