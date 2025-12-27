import { useEffect, useRef, useState } from 'react'
import { HyperText } from '../ui/hyper-text'

export default function Balance({ password }) {
    const [balance, setBalance] = useState(0)
    const currencyRef = useRef(null)

    useEffect(() => {
        async function fetchBalance() {
            try {
                const res = await fetch(
                    `${
                        import.meta.env.VITE_API_URL
                    }/monobank/balance?password=${password}`,
                )
                const data = await res.json()
                console.log(data)

                setBalance(data.balance)
            } catch (e) {
                console.error('Помилка при отриманні балансу', e)
            }
        }

        fetchBalance()
    }, [])

    const startAnimation = () => currencyRef.current?.classList.add('active')
    const finishAnimation = () =>
        currencyRef.current?.classList.remove('active')

    return (
        <div className="flex justify-center items-center bg-gray-900 p-10 min-h-screen app">
            <HyperText
                key={balance}
                animateOnHover={false}
                startOnView={false}
                duration={1800}
                characterSet={'0123456789'.split('')}
                onStart={startAnimation}
                onComplete={finishAnimation}
            >
                {Math.floor(balance).toLocaleString('uk-UA')}
            </HyperText>

            <span ref={currencyRef} className="currency">
                ₴
            </span>
        </div>
    )
}
