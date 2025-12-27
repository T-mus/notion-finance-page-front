import { useEffect, useState } from 'react'
import TransactionsRanges from './TransactionsRanges'
import TransactionsChart from './TransactionsChart'
import DateRangePicker from './DateRangePicker'
import TransactionTypeSelector from './TransactionTypeSelector'
import TransactionSourceSelector from './TransactionSourceSelector'
import { getRangeDate } from './getRangeDate'
import './Transactions.scss'

// prettier-ignore
export default function Transactions({ password }) {
    const [rangeKey, setRangeKey] = useState('month')
    const [transactionType, setTransactionType] = useState('income')
    const [dateRange, setDateRange] = useState(() => {
        const r = getRangeDate('month')
        return {
            startDate: new Date(r.startDate),
            endDate: new Date(r.endDate),
            key: 'selection',
        }
    })

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [selectedSource, setSelectedSource] = useState(null)

    const handleDateRangeChange = (newRange) => {
        setDateRange(newRange)
        setRangeKey(null)
    }

    useEffect(() => {
        const r = getRangeDate(rangeKey)
        if (!r) return

        setDateRange({
            startDate: new Date(r.startDate),
            endDate: new Date(r.endDate),
            key: 'selection',
        })
    }, [rangeKey])

    useEffect(() => {
        async function fetchData() {
            setLoading(true)

            try {
                const startDate = dateRange.startDate
                    .toISOString()
                    .split('T')[0]
                const endDate = dateRange.endDate.toISOString().split('T')[0]

                let url = `${import.meta.env.VITE_API_URL}/transactions/${transactionType}?password=${password}&startDate=${startDate}&endDate=${endDate}`

                if (transactionType === 'income' && selectedSource) {
                    url += `&source=${encodeURIComponent(selectedSource)}`
                }

                const res = await fetch(url)

                const json = await res.json()
                setData(json || [])
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [dateRange, transactionType, selectedSource])

    return (
        <div className="transactions">
            <div className="transactions__header">
                <div style={{ display: 'flex', gap: '8px' }}>
                    <TransactionTypeSelector
                        selectedType={transactionType}
                        onChange={(type) => {
                            setTransactionType(type)
                            setSelectedSource(null)
                        }}
                    />

                    {transactionType === 'income' && (
                        <TransactionSourceSelector
                            selectedSource={selectedSource}
                            onChange={setSelectedSource}
                        />
                    )}
                </div>

                <DateRangePicker
                    range={dateRange}
                    onChange={handleDateRangeChange}
                />
            </div>

            <div
                style={{
                    opacity: loading ? 0.5 : 1,
                    pointerEvents: loading ? 'none' : 'auto',
                    transition: 'opacity 0.2s ease',
                }}
            >
                <TransactionsChart
                    data={data}
                    transactionType={transactionType}
                />

                <TransactionsRanges
                    activeRange={rangeKey}
                    onChange={setRangeKey}
                />
            </div>
        </div>
    )
}
