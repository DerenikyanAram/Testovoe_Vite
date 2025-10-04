import { Filter } from '../types';


interface Props {
    filter: Filter;
    setFilter: (f: Filter) => void;
    activeCount: number;
}


const FILTERS: { key: Filter; label: string }[] = [
    { key: 'all', label: 'Все' },
    { key: 'active', label: 'Активные' },
    { key: 'completed', label: 'Выполненные' },
];


export default function FilterBar({ filter, setFilter, activeCount }: Props) {
    return (
        <div className="toolbar">
        <div className="filters">
            {FILTERS.map((f) => (
                    <button
                        key={f.key}
                className={filter === f.key ? 'btn active' : 'btn'}
    onClick={() => setFilter(f.key)}
>
    {f.label}
    </button>
))}
    </div>
    <div className="counter">Осталось {activeCount} задач</div>
    </div>
);
}