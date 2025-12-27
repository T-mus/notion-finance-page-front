import { useEffect, useState } from 'react'
import CustomSelect from './CustomSelect'

export default function TransactionSourceSelector({
    selectedSource,
    onChange,
}) {
    const [sources, setSources] = useState([])

    useEffect(() => {
        async function fetchSources() {
            try {
                const res = await fetch(
                    `${
                        import.meta.env.VITE_API_URL
                    }/transactions/income-sources`,
                )
                const json = await res.json()
                const options = [
                    { value: null, label: 'All Sources' },
                    ...json.map((s) => ({ value: s.name, label: s.name })),
                ]
                setSources(options)
            } catch (e) {
                console.error('Failed to load sources', e)
            }
        }
        fetchSources()
    }, [])

    return (
        <CustomSelect
            value={selectedSource}
            onChange={onChange}
            options={sources}
            placeholder="All Sources"
        />
    )
}
