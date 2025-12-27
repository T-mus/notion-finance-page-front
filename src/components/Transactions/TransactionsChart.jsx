import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    TimeScale,
    Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import 'chartjs-adapter-date-fns'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    TimeScale,
    Filler,
)

export default function TransactionsChart({ data, transactionType }) {
    const isIncome = transactionType === 'income'
    const lineColor = isIncome ? '#8B5CF6' : '#F97316'

    const isEmpty = !data || data.length === 0

    // Функція для нормалізації дати до YYYY-MM-DD
    const normalizeDate = (dateString) => {
        const date = new Date(dateString)
        const year = date.getFullYear()
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        return `${year}-${month}-${day}`
    }

    let chartData
    if (isEmpty) {
        // Декоративний графік з фейковими датами
        const today = new Date()
        const fakeDates = []
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today)
            date.setDate(today.getDate() - i)
            fakeDates.push(date.toISOString().split('T')[0])
        }

        chartData = {
            labels: fakeDates,
            datasets: [
                {
                    label: 'No Data',
                    data: [4000, 6000, 5000, 7000, 6500, 8000, 7500],
                    borderColor: lineColor,
                    backgroundColor: lineColor + '20',
                    borderWidth: 1,
                    tension: 0.4,
                    pointRadius: 0,
                    fill: true,
                },
            ],
        }
    } else {
        // Агрегація: групуємо по даті і зберігаємо всі транзакції
        const aggregatedData = data.reduce((acc, curr) => {
            const date = normalizeDate(curr.date)
            if (!acc[date]) {
                acc[date] = {
                    total: 0,
                    transactions: [],
                }
            }
            acc[date].total += Math.abs(curr.amount)
            acc[date].transactions.push(curr)
            return acc
        }, {})

        // Перетворюємо в масив і сортуємо
        const sortedData = Object.keys(aggregatedData)
            .map((date) => ({
                date,
                amount: aggregatedData[date].total,
                transactions: aggregatedData[date].transactions,
            }))
            .sort((a, b) => new Date(a.date) - new Date(b.date))

        chartData = {
            labels: sortedData.map((d) => d.date),
            datasets: [
                {
                    label: isIncome ? 'Income' : 'Expenses',
                    data: sortedData.map((d) => d.amount),
                    transactions: sortedData.map((d) => d.transactions),
                    borderColor: lineColor,
                    backgroundColor: lineColor + '20',
                    borderWidth: 2,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    pointHoverBackgroundColor: lineColor,
                    pointHoverBorderColor: '#fff',
                    pointHoverBorderWidth: 2,
                    fill: true,
                    clip: false,
                },
            ],
        }
    }

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
            padding: {
                left: 5,
                right: 5,
                top: 5,
                bottom: 5,
            },
        },
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                enabled: !isEmpty,
                mode: 'index',
                intersect: false,
                backgroundColor: '#383836',
                borderColor: '#444',
                borderWidth: 1,
                titleColor: '#fff',
                bodyColor: '#fff',
                padding: 12,
                cornerRadius: 8,
                displayColors: false,
                callbacks: {
                    label: function (context) {
                        const datasetIndex = context.datasetIndex
                        const dataIndex = context.dataIndex
                        const transactions =
                            context.chart.data.datasets[datasetIndex]
                                .transactions[dataIndex]

                        if (transactions.length === 1) {
                            return `${Math.round(context.parsed.y)} UAH`
                        }

                        const lines = [
                            `Total: ${Math.round(context.parsed.y)} UAH`,
                            '',
                        ]

                        transactions.forEach((t, idx) => {
                            lines.push(
                                `${idx + 1}. ${Math.round(
                                    Math.abs(t.amount),
                                )} UAH`,
                            )
                        })

                        return lines
                    },
                },
            },
        },
        scales: {
            x: {
                type: 'time',
                time: {
                    unit: 'day',
                    displayFormats: {
                        day: 'd MMM',
                    },
                },
                grid: {
                    display: false,
                },
                ticks: {
                    display: false,
                },
                border: {
                    display: false,
                },
            },
            y: {
                beginAtZero: true,
                min: 0,
                max: isEmpty ? 10000 : undefined,
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                    drawBorder: false,
                },
                ticks: {
                    display: true,
                    color: 'rgba(255, 255, 255, 0.7)',
                    font: {
                        size: 12,
                    },
                    callback: function (value) {
                        if (value >= 1000000) {
                            return (value / 1000000).toFixed(1) + 'm'
                        }
                        if (value >= 1000) {
                            return (value / 1000).toFixed(0) + 'k'
                        }
                        return value
                    },
                },
                border: {
                    display: false,
                },
            },
        },
        interaction: {
            mode: 'nearest',
            axis: 'x',
            intersect: false,
        },
    }

    return (
        <div
            className="transactions__chart-wrapper"
            style={{ position: 'relative', height: '350px', width: '100%' }}
        >
            <div
                className="transactions__chart"
                style={{
                    height: '100%',
                    width: '100%',
                    filter: isEmpty ? 'blur(4px)' : 'none',
                    opacity: isEmpty ? 0.9 : 1,
                    transition: 'all 0.3s ease',
                }}
            >
                <Line data={chartData} options={options} />
            </div>

            {isEmpty && (
                <div className="transactions__chart-overlay">
                    <div className="no-data-message">No data found</div>
                </div>
            )}
        </div>
    )
}
