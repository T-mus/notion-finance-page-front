import CustomSelect from './CustomSelect'

export default function TransactionTypeSelector({ selectedType, onChange }) {
    const options = [
        { value: 'income', label: 'Income' },
        { value: 'expenses', label: 'Expenses' },
    ]

    return (
        <CustomSelect
            value={selectedType}
            onChange={onChange}
            options={options}
            placeholder="Select Type"
        />
    )
}
