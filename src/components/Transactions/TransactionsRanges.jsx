const ranges = [
    { key: 'week', label: '1W' },
    { key: 'month', label: '1M' },
    { key: '3months', label: '3M' },
    { key: '6months', label: '6M' },
    { key: 'year', label: '1Y' },
]

export default function TransactionsRanges({ activeRange, onChange }) {
    return (
        <div className="ranges">
            {ranges.map((range) => (
                <button
                    key={range.key}
                    className={activeRange === range.key ? 'active' : ''}
                    onClick={() => onChange(range.key)}
                >
                    {range.label}
                </button>
            ))}
        </div>
    )
}
